Project: Plan — Event Social Platform
Backend: Node.js + Supabase
Architecture: REST API + Service Layer + PostgreSQL

🧭 1. Project Overview

Plan is a social event platform where users:

Create events
Publish posts related to events
Interact via comments
Discover events through a social feed
✅ Authentication Status

NOTE:
Login and Register systems already exist from a previous project and are handled by Supabase Authentication.

This backend does NOT implement authentication endpoints.

Responsibilities of this backend:

Validate Supabase JWT tokens
Protect private routes
Attach authenticated user information to requests
🏗️ 2. Tech Stack
Backend
Node.js
Express.js
TypeScript (recommended)
Supabase JS SDK
Database
PostgreSQL (Supabase)
Storage
Supabase Storage
avatars
event covers
📂 3. Project Structure
backend/
│
├── src/
│   ├── config/
│   │   └── supabaseClient.ts
│
│   ├── modules/
│   │   ├── profile/
│   │   ├── events/
│   │   ├── posts/
│   │   ├── comments/
│   │   ├── schedule/
│   │   └── search/
│
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── error.middleware.ts
│   │
│   └── server.ts
│
└── BACKEND_PLAN.md
🔐 4. Authentication Strategy

Authentication handled externally by Supabase.

Frontend sends token:

Authorization: Bearer <supabase_access_token>

Backend middleware:

Verifies token
Extracts user id
Adds user to request
req.user.id
🗄️ 5. Database Schema
👤 Profiles

profiles

field	type
id	uuid PK
username	text
full_name	text
email	text
avatar_url	text
events_count	integer
created_at	timestamp
🎉 Events

events

field	type
id	uuid PK
creator_id	uuid
name	text
category	text
cover_url	text
location	text
date	date
time	time
description	text
price	integer
ticket_url	text
created_at	timestamp

Relationship:

profiles.id → events.creator_id
📝 Posts (Event Social Posts)

Users publish posts connected to events.

posts

field	type
id	uuid PK
author_id	uuid
event_id	uuid
content	text
created_at	timestamp

Relationships:

profiles.id → posts.author_id
events.id → posts.event_id
💬 Comments

comments

field	type
id	uuid PK
post_id	uuid
author_id	uuid
content	text
created_at	timestamp

Relationships:

posts.id → comments.post_id
profiles.id → comments.author_id
📅 Schedule View
CREATE VIEW events_by_day AS
SELECT * FROM events
ORDER BY date ASC;
🚀 6. API Endpoints

Base URL:

/api/v1
👤 PROFILE API
Get My Profile
GET /profile/me
Update Profile
PATCH /profile
🎉 EVENTS API
Create Event
POST /events
Update Event
PATCH /events/:id
Delete Event
DELETE /events/:id
Get Event
GET /events/:id
📝 POSTS API
Create Post

User writes text + selects event.

POST /posts

Body:

{
  "event_id": "uuid",
  "content": "We are excited for this event!"
}
Main Feed
GET /posts?page=1&limit=10

Returns:

post
author info
linked event
comment count
Event Posts
GET /events/:id/posts
Delete Post
DELETE /posts/:id

Author only.

💬 COMMENTS API
Create Comment
POST /comments

Body:

{
  "post_id": "uuid",
  "content": "I will attend!"
}
Get Comments
GET /posts/:id/comments
Delete Comment
DELETE /comments/:id
🔎 SEARCH API
Search Events
GET /search/events?q=music

Searches:

event name
category
location (future)
📅 SCHEDULE API
GET /schedule?date=YYYY-MM-DD
🏠 MAIN PAGE FEEDS
Current Month Events
GET /events/month/current
Popular Events
GET /events/popular

Future ranking signals:

number of posts
comments
engagement
🧠 7. Business Logic Layer

Services handle:

ownership verification
validation
feed aggregation
pagination
search filtering
counters update
📦 8. Storage Strategy

Buckets:

avatars/
event-covers/
🔒 9. Security
Supabase JWT validation
Row Level Security
Author-only modification
Input validation
Rate limiting (future)
⚡ 10. Future Features
Likes
Follow system
Notifications
Event RSVP
Realtime updates
Trending algorithm
AI recommendations
✅ 11. Development Phases
Phase 1 — Core

✔ Profiles
✔ Events CRUD
✔ Schedule
✔ Search

Phase 2 — Social

✔ Posts
✔ Comments
✔ Feed API

Phase 3 — Scaling
Redis caching
Background jobs
Feed ranking
Notification system
🎯 Final Goal

Create a production-ready scalable social event platform backend combining event discovery and social interaction.