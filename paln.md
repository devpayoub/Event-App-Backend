# Backend Autonomous API Testing Plan

Project: Event Management Backend
Stack: Node.js + TypeScript + Supabase

---

## ⚠️ IMPORTANT NOTE

- Login and Register APIs already exist.
- No hardcoded values must be used.
- The AI must discover API contracts dynamically.

---

## 🎯 Objective

Create an autonomous AI testing workflow that:

1. Scans backend source code.
2. Detects all API endpoints automatically.
3. Extracts request schemas.
4. Generates valid payloads dynamically.
5. Executes API tests using curl.
6. Validates responses and authentication rules.

---

## 🧠 AI Responsibilities

The AI agent must:

### 1. Discover APIs

Analyze the backend project and detect:

- Route files
- Controllers
- HTTP methods
- Base API prefix
- Middleware usage

Expected discovery targets:

- GET routes
- POST routes
- PUT/PATCH routes
- DELETE routes

The AI must NOT rely on manual endpoint lists.

---

### 2. Extract API Contracts

For every endpoint, automatically infer:

- Required headers
- Authorization requirement
- Request body fields
- Query parameters
- Path parameters
- Validation schemas
- Expected status codes

Sources to analyze:

- route definitions
- controllers
- DTO/types/interfaces
- validation middleware
- Supabase queries

---

### 3. Authentication Handling

AI must:

1. Detect login endpoint.
2. Execute authentication request.
3. Extract access token from response.
4. Store token securely in runtime memory.
5. Attach token automatically to protected routes.

Authorization header format:

Authorization: Bearer <token>

---

### 4. Dynamic Payload Generation

AI must generate test values automatically based on:

- field names
- types
- validation rules
- database relations

Examples of inference:

- email → valid email string
- date → ISO date
- time → valid time format
- url → valid URL
- uuid/id → extracted from previous API responses
- foreign keys → reuse created resources

The AI must chain requests logically.

---

### 5. Resource Chaining Strategy

AI should:

1. Create parent resources first.
2. Extract returned IDs.
3. Reuse IDs in dependent APIs.

Example workflow:

- authenticate user
- create event
- capture event_id
- create post linked to event
- create comment linked to post
- fetch schedule using created event

---

### 6. Automatic curl Generation

For each endpoint AI must produce:

- HTTP method
- URL
- headers
- body payload
- query parameters

Then execute:

curl <generated_request>

No static values allowed.

---

### 7. Validation Rules

AI must verify:

- HTTP status correctness
- JSON response validity
- Required fields exist
- Error handling works
- Authorization protection enforced
- Database mutation consistency

---

### 8. Negative Testing

AI must automatically test:

- missing fields
- invalid payload types
- unauthorized requests
- invalid IDs
- empty query parameters

Expected outcome:
Proper error responses without server crash.

---

### 9. API Categorization

AI must group APIs into logical domains:

- Authentication
- Profile
- Events
- Schedule
- Feed
- Search
- Posts
- Comments

---

### 10. Reporting

After execution AI must generate:

- tested endpoints list
- passed tests
- failed tests
- security issues detected
- missing validation warnings
- performance anomalies

Output format:

API_TEST_REPORT.md

---

## 🔁 Continuous Testing Mode

AI should support re-running tests when:

- new routes added
- schema changes
- backend restarts
- pull request opened

---

## ✅ Definition of Done

Backend passes when:

- All endpoints discovered automatically
- Auth flow validated
- CRUD lifecycle confirmed
- Relations verified
- No unauthorized access allowed
- No unhandled errors detected

---

## 🧩 AI Execution Directive (MASTER PROMPT)

You are an autonomous backend QA agent.

Your mission:
- analyze the backend codebase
- discover all APIs automatically
- infer schemas
- generate valid data dynamically
- chain requests logically
- execute curl tests
- validate responses
- produce a final testing report

Never use hardcoded values.
Always infer data from API definitions and previous responses.