# Forwarder App Backend

Node.js/Express backend with MongoDB and WebSocket support for the forwarder app.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/forwarder_db
JWT_SECRET=your_jwt_secret_key
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Auth
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### User
- GET `/api/user/profile` - Get user profile (requires auth)
- PUT `/api/user/profile` - Update user profile (requires auth)
- GET `/api/user/subscriptions` - Get user subscriptions (requires auth)
- POST `/api/user/subscriptions` - Create subscription (requires auth)
- PUT `/api/user/subscriptions/:id` - Update subscription (requires auth)

## WebSocket Events

### Client -> Server
- `join` - Join with userId
- `forwarding_update` - Send forwarding updates
- `subscription_update` - Send subscription updates
- `profile_update` - Send profile updates

### Server -> Client
- `forwarding_update` - Receive forwarding updates
- `subscription_update` - Receive subscription updates
- `profile_update` - Receive profile updates

## MongoDB Collections

- `users` - User accounts
- `subscriptions` - User subscriptions
