# Liftoff.ai Community Platform

A full-stack community platform for entrepreneurs running SMBs in India, built for integration with the [Wadhwani Foundation Liftoff.ai](https://wadhwaniliftoff.ai/en/login) platform.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + React 18 + Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite via Prisma ORM
- **Auth**: JWT-based authentication with cookie sessions

## Features

- **Venture Directory** - Browse and search startup profiles with filtering by category
- **Community Feed** - Ask questions, share insights, and help fellow founders
- **Popular Asks** - Browse most discussed topics across categories
- **Dashboard** - Track engagement metrics, activity feed, and upcoming sessions
- **Connections** - Manage your network and collaboration requests
- **Sessions** - Schedule and track mentoring sessions
- **User Profile** - Venture profile with seeking/offering, team info, metrics
- **Authentication** - Username/password login, mobile OTP flow, and signup with onboarding
- **Wadhwani SSO** - OAuth integration with Wadhwani Liftoff.ai platform

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up the database and seed sample data
npm run db:setup

# 3. Start the development server
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Test Credentials

- **Username**: `gagandeep`
- **Password**: `wfglobal`

## Project Structure

```
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.mjs            # Sample data seeder
├── src/
│   ├── app/
│   │   ├── api/             # API routes
│   │   │   ├── auth/        # Login, signup, logout, Wadhwani SSO
│   │   │   ├── ventures/    # Venture CRUD
│   │   │   ├── posts/       # Posts + replies
│   │   │   ├── connections/ # Connection management
│   │   │   ├── sessions/    # Session management
│   │   │   └── dashboard/   # Dashboard stats
│   │   ├── community/       # Main app (authenticated)
│   │   ├── login/           # Login page
│   │   └── signup/          # Signup + onboarding flow
│   └── lib/
│       ├── prisma.js        # Prisma client singleton
│       ├── auth.js          # JWT auth utilities
│       └── wadhwani-integration.js  # Wadhwani platform integration
├── .env.example             # Environment variables template
└── package.json
```

## Database

The app uses SQLite for simplicity. The database file is stored at `prisma/dev.db`.

### Database Commands

```bash
npm run db:generate   # Generate Prisma client
npm run db:push       # Push schema changes to DB
npm run db:seed       # Seed sample data
npm run db:setup      # Push schema + seed (full setup)
```

## Wadhwani Foundation Integration

The platform includes integration points for the Wadhwani Liftoff.ai platform:

### SSO (Single Sign-On)

Users can log in using their existing Wadhwani Liftoff.ai accounts. To enable:

1. Obtain OAuth credentials from the Wadhwani Foundation team
2. Set environment variables:
   ```
   WADHWANI_CLIENT_ID=your_client_id
   WADHWANI_CLIENT_SECRET=your_client_secret
   WADHWANI_REDIRECT_URI=https://your-domain.com/api/auth/wadhwani/callback
   ```
3. The SSO login button will appear on the login page when configured

### Integration Points

- **`/api/auth/wadhwani`** - Initiates SSO login redirect
- **`/api/auth/wadhwani/callback`** - Handles OAuth callback, creates/links user accounts
- **`src/lib/wadhwani-integration.js`** - Integration utilities:
  - `getWadhwaniLoginUrl()` - Generate SSO redirect URL
  - `exchangeWadhwaniCode()` - Exchange auth code for tokens
  - `getWadhwaniUserProfile()` - Fetch user profile
  - `syncProfileToWadhwani()` - Sync community profile back
  - `mapWadhwaniUserToCommunityUser()` - Map profile formats
  - `notifyWadhwaniEvent()` - Send community events

### Embedding

The community can be embedded within the main Liftoff.ai platform as an iframe or micro-frontend. The layout adapts to embedded mode when accessed with `?embed=true` query parameter.

## API Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/login` | POST | Login with credentials or mobile |
| `/api/auth/signup` | POST | Register new user + venture |
| `/api/auth/logout` | POST | Sign out |
| `/api/auth/me` | GET | Get current user |
| `/api/auth/wadhwani` | GET | Wadhwani SSO redirect |
| `/api/auth/wadhwani/callback` | GET | Wadhwani SSO callback |
| `/api/ventures` | GET | List ventures (search, filter) |
| `/api/ventures/:id` | GET | Get venture details |
| `/api/posts` | GET/POST | List or create posts |
| `/api/posts/:id` | GET/PATCH | Get post details / like / resolve |
| `/api/posts/:id/replies` | POST | Add reply to post |
| `/api/connections` | GET/POST | List or create connections |
| `/api/connections/:id` | PATCH | Accept/reject connection |
| `/api/sessions` | GET/POST | List or create sessions |
| `/api/dashboard` | GET | Get dashboard stats |

## Deployment

### Production Build

```bash
npm run build
npm start
```

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Key variables:
- `JWT_SECRET` - Secret key for JWT token signing (required in production)
- `WADHWANI_*` - Wadhwani integration credentials (optional, enables SSO)
