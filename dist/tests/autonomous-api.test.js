import { describe, it, expect, beforeAll } from 'vitest';
import request from 'supertest';
import app from '../server.js';
import { supabase } from '../config/supabaseClient.js';
import { faker } from '@faker-js/faker';
import { fileURLToPath } from 'url';
import fs from 'fs';
import path from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
describe('Autonomous API Discovery & Validation', () => {
    let authToken;
    let testUser;
    let discoveredRoutes = [];
    let createdResources = {}; // module -> id
    const TEST_EMAIL = `test-agent-${Date.now()}@example.com`;
    const TEST_PASSWORD = 'TestPassword123!';
    beforeAll(async () => {
        console.log('🚀 Starting Autonomous Discovery...');
        // 1. Discover Routes
        const modulesDir = path.resolve(__dirname, '../modules');
        const moduleFolders = fs.readdirSync(modulesDir);
        for (const folder of moduleFolders) {
            const routesPath = path.join(modulesDir, folder, `${folder}.routes.ts`);
            if (fs.existsSync(routesPath)) {
                const content = fs.readFileSync(routesPath, 'utf-8');
                const regex = /router\.(get|post|patch|put|delete)\('([^']+)'/g;
                let match;
                while ((match = regex.exec(content)) !== null) {
                    const [_, method, routePath] = match;
                    const line = content.split('\n').find(l => l.includes(match[0]));
                    const isPublic = !line?.includes('authenticateToken');
                    discoveredRoutes.push({
                        module: folder,
                        method: method.toUpperCase(),
                        path: `/api/v1/${folder === 'profile' ? 'profile' : folder}${routePath === '/' ? '' : routePath}`,
                        isPublic
                    });
                }
            }
        }
        // 2. Auth
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
            email: TEST_EMAIL,
            password: TEST_PASSWORD,
        });
        if (signUpError)
            throw signUpError;
        testUser = signUpData.user;
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
            email: TEST_EMAIL,
            password: TEST_PASSWORD,
        });
        if (signInError)
            throw signInError;
        authToken = signInData.session.access_token;
    });
    it('should validate all discovered endpoints with resource chaining', async () => {
        const results = [];
        // Split into primary tests and cleanup (deletes)
        const primaryRoutes = discoveredRoutes.filter(r => r.method !== 'DELETE');
        const cleanupRoutes = discoveredRoutes.filter(r => r.method === 'DELETE');
        // Sort primary routes by module order: profile -> events -> posts -> comments
        const moduleOrder = ['profile', 'events', 'posts', 'comments', 'upload', 'search', 'schedule'];
        const sortedPrimary = primaryRoutes.sort((a, b) => {
            if (a.module !== b.module) {
                return moduleOrder.indexOf(a.module) - moduleOrder.indexOf(b.module);
            }
            // Within a module, POST should come first
            if (a.method === 'POST')
                return -1;
            if (b.method === 'POST')
                return 1;
            return 0;
        });
        const runRoute = async (route) => {
            let finalPath = route.path;
            // 1. Handle Path Parameters
            if (finalPath.includes(':')) {
                finalPath = finalPath.replace(/:[^\/]+/g, (match) => {
                    if (match === ':id' || match === ':postId' || match === ':eventId' || match === ':commentId') {
                        // Priority: specific module ID -> generic module ID -> random
                        const moduleName = route.module;
                        return createdResources[match.slice(1)] || createdResources[moduleName] || faker.string.uuid();
                    }
                    return '123';
                });
            }
            // 2. Handle Query Parameters
            if (finalPath.includes('/search/events')) {
                finalPath += '?q=Music';
            }
            else if (finalPath.includes('/schedule')) {
                finalPath += '?date=' + new Date().toISOString().split('T')[0];
            }
            console.log(`🧪 Testing [${route.method}] ${finalPath} ...`);
            try {
                const req = request(app);
                let agent = req[route.method.toLowerCase()](finalPath);
                if (!route.isPublic) {
                    agent = agent.set('Authorization', `Bearer ${authToken}`);
                }
                if (['POST', 'PATCH', 'PUT'].includes(route.method)) {
                    const payload = generatePayload(route, createdResources);
                    agent = agent.send(payload);
                }
                const start = Date.now();
                const res = await agent;
                const duration = Date.now() - start;
                // Store created ID for chaining
                if (route.method === 'POST' && res.body?.id) {
                    createdResources[route.module] = res.body.id;
                    // Also store specifically for parameter matching
                    if (route.module === 'events')
                        createdResources['eventId'] = res.body.id;
                    if (route.module === 'posts')
                        createdResources['postId'] = res.body.id;
                    if (route.module === 'comments')
                        createdResources['commentId'] = res.body.id;
                }
                results.push({
                    method: route.method,
                    path: finalPath,
                    status: res.status,
                    duration: `${duration}ms`,
                    body: res.body
                });
                if (res.status >= 500) {
                    console.error(`💥 SERVER ERROR on [${route.method}] ${finalPath}:`, JSON.stringify(res.body, null, 2));
                }
            }
            catch (err) {
                results.push({
                    method: route.method,
                    path: finalPath,
                    status: 'ERROR',
                    duration: '0ms',
                    body: err.message
                });
            }
        };
        // Execute primary tests
        for (const route of sortedPrimary) {
            await runRoute(route);
        }
        // Execute cleanups
        console.log('🧹 Starting Cleanup...');
        for (const route of cleanupRoutes) {
            await runRoute(route);
        }
        // Generate Report
        const reportPath = path.resolve(__dirname, '../../API_TEST_REPORT.md');
        let reportContent = `# API Test Report - ${new Date().toISOString()}\n\n`;
        reportContent += `| Method | Path | Status | Duration | Result |\n`;
        reportContent += `|--------|------|--------|----------|--------|\n`;
        results.forEach(r => {
            const pass = (typeof r.status === 'number' && r.status < 400) ? '✅' : '❌';
            reportContent += `| ${r.method} | ${r.path} | ${r.status} | ${r.duration} | ${pass} |\n`;
        });
        fs.writeFileSync(reportPath, reportContent);
        const failures = results.filter(r => r.status >= 500 || r.status === 'ERROR');
        expect(failures.length).toBe(0);
    });
    function generatePayload(route, refs) {
        switch (route.module) {
            case 'events':
                return {
                    name: faker.company.catchPhrase(),
                    description: faker.lorem.paragraph(),
                    date: faker.date.future().toISOString().split('T')[0],
                    location: faker.location.city(),
                    category: 'Music',
                    cover_url: faker.image.url(),
                    price: faker.number.int({ min: 0, max: 100 })
                };
            case 'posts':
                return {
                    content: faker.lorem.sentence(),
                    event_id: refs['events'] || faker.string.uuid()
                };
            case 'comments':
                return {
                    content: faker.lorem.sentence(),
                    post_id: refs['posts'] || faker.string.uuid()
                };
            case 'profile':
                return {
                    full_name: faker.person.fullName(),
                    username: faker.internet.username().replace(/\W/g, '_'), // Ensure no dots/special chars for test stability
                    avatar_url: faker.image.avatar()
                };
            default:
                return {};
        }
    }
});
//# sourceMappingURL=autonomous-api.test.js.map