# Event App Backend

## Overview
Backend API service for the Event App built with Node.js and Express. Provides RESTful endpoints for event management, user authentication, and data persistence.

## Installation

### Prerequisites
- Node.js (v18+)
- npm (v8+)

### Setup
```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your configuration
# (See Environment Variables section below)
```

## Running the Project

### Development
```bash
npm run dev
```
Server runs at `http://localhost:3000`

### Production
```bash
npm start
```

## Environment Variables (.env)
Create a `.env` file in the project root with these variables:

```
DB_HOST=your_database_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=3000
NODE_ENV=development
```

**Important:** Never commit `.env` to version control. It's already ignored via `.gitignore`.

## API Endpoints
- `GET /api/events` - List all events
- `POST /api/events` - Create new event
- `GET /api/events/:id` - Get event details
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `POST /api/auth/login` - User authentication
- `POST /api/auth/register` - User registration

## Project Structure
```
backend/
├── src/           # Source code
│   ├── controllers/  # Route handlers
│   ├── models/       # Database models
│   ├── routes/       # API routes
│   ├── middleware/   # Authentication & validation
│   └── utils/        # Helper functions
├── .env           # Local environment variables (ignored)
├── .env.example   # Template for .env
├── .gitignore     # File exclusion list
├── package.json   # Project dependencies
└── README.md      # This file
```

## Testing
```bash
npm test
```

## Credits
- worthshen (initial setup)
- claud kode (configuration)

## License
MIT License