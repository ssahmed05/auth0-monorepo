# Auth0 + Next.js + NestJS Monorepo Example

This is a complete authentication example using Auth0, Next.js (frontend), and NestJS (backend) in a monorepo structure.

## 🏗️ Project Structure

```
auth0-example/
├── apps/
│   ├── api/                    # NestJS Backend API
│   │   ├── src/
│   │   │   ├── api.controller.ts
│   │   │   ├── api.module.ts
│   │   │   ├── api.service.ts
│   │   │   └── main.ts
│   │   └── test/
│   ├── frontend/               # Next.js Frontend
│   │   ├── app/
│   │   │   ├── api/auth/       # Auth0 API routes
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/
│   │   └── public/
│   └── auth0-example/          # Main NestJS app
├── libs/
│   └── auth/                   # Shared Auth0 library
│       ├── src/
│       │   ├── auth.module.ts
│       │   ├── auth.service.ts
│       │   ├── guards/auth.guard.ts
│       │   ├── decorators/auth.decorator.ts
│       │   └── interfaces/auth.interface.ts
│       └── index.ts
├── .env.local                  # Environment configuration
└── package.json               # Root package.json with workspace config
```

## 🚀 Features

- **Authentication**: Complete Auth0 integration with login/logout
- **Protected Routes**: JWT validation on backend API endpoints
- **User Management**: User profile display and management
- **API Integration**: Secure communication between frontend and backend
- **Monorepo Structure**: Shared libraries and unified development experience
- **TypeScript**: Full TypeScript support across all applications

## 📋 Prerequisites

1. **Node.js** (v18 or higher)
2. **Yarn** package manager
3. **Auth0 Account** (free tier available)

## 🛠️ Setup Instructions

### 1. Clone and Install Dependencies

\`\`\`bash
git clone <your-repo-url>
cd auth0-example
yarn install
\`\`\`

### 2. Auth0 Configuration

#### Create Auth0 Application
1. Go to [Auth0 Dashboard](https://manage.auth0.com/)
2. Create a new **Single Page Application**
3. Configure the following settings:
   - **Allowed Callback URLs**: \`http://localhost:3001/api/auth/callback\`
   - **Allowed Logout URLs**: \`http://localhost:3001\`
   - **Allowed Web Origins**: \`http://localhost:3001\`

#### Create Auth0 API
1. Go to **APIs** section in Auth0 Dashboard
2. Create a new API with identifier (e.g., \`https://your-api-identifier\`)
3. Note down the **Domain**, **Client ID**, **Client Secret**, and **API Identifier**

### 3. Environment Configuration

Update the \`.env.local\` file in the root directory:

\`\`\`env
# Auth0 Configuration - Frontend (Next.js)
AUTH0_SECRET='use-a-long-random-value-to-secure-your-jwts'
AUTH0_BASE_URL='http://localhost:3001'
AUTH0_ISSUER_BASE_URL='https://your-auth0-domain.auth0.com'
AUTH0_CLIENT_ID='your-auth0-client-id'
AUTH0_CLIENT_SECRET='your-auth0-client-secret'

# Auth0 Configuration - Backend (NestJS)
AUTH0_DOMAIN='your-auth0-domain.auth0.com'
AUTH0_AUDIENCE='https://your-api-identifier'
\`\`\`

**Important**: Replace the placeholder values with your actual Auth0 configuration.

### 4. Install Frontend Dependencies

\`\`\`bash
cd apps/frontend
yarn install
\`\`\`

## 🏃‍♂️ Running the Application

### Development Mode (Both Apps)

\`\`\`bash
# Install concurrently for running both apps
yarn add -D -W concurrently

# Run both frontend and backend
yarn start:dev
\`\`\`

This will start:
- **Backend API**: http://localhost:3000
- **Frontend**: http://localhost:3001

### Individual Apps

\`\`\`bash
# Backend only
yarn start:api

# Frontend only
yarn start:frontend
\`\`\`

## 📡 API Endpoints

### Public Endpoints
- \`GET /api/public\` - Public endpoint (no authentication required)
- \`GET /api\` - Hello world endpoint

### Protected Endpoints
- \`GET /api/protected\` - Protected endpoint (requires valid JWT token)

## 🔧 Available Scripts

\`\`\`bash
# Development
yarn start:dev          # Run both apps concurrently
yarn start:api          # Run backend API only
yarn start:frontend     # Run frontend only

# Building
yarn build              # Build all apps
yarn build:api          # Build backend API
yarn build:frontend     # Build frontend

# Testing
yarn test               # Run tests
yarn test:e2e           # Run e2e tests

# Code Quality
yarn lint               # Run linter
yarn format             # Format code
\`\`\`

## 🔐 How It Works

### Authentication Flow

1. **User clicks "Login"** → Redirects to Auth0
2. **Auth0 authenticates** → Redirects back with code
3. **Next.js exchanges code** → Gets access token and ID token
4. **Frontend stores session** → User is logged in
5. **API calls include token** → Backend validates JWT

### JWT Validation

The backend uses the shared \`@app/auth\` library which:
- Validates JWT tokens against Auth0's public keys
- Extracts user information from tokens
- Provides guards and decorators for route protection

## 🏗️ Monorepo Architecture

### Why NestJS Monorepo?

1. **Shared Libraries**: Common Auth0 configuration and utilities
2. **Type Safety**: Shared TypeScript interfaces
3. **Development Experience**: Single repository, unified tooling
4. **Build System**: Coordinated builds and deployments

### Shared Auth Library

The \`libs/auth\` library provides:
- **AuthModule**: Injectable Auth0 service
- **AuthGuard**: JWT validation guard
- **AuthService**: Auth0 configuration management
- **User Decorator**: Extract user from JWT
- **TypeScript Interfaces**: Shared types

## 🚀 Deployment

### Frontend (Vercel/Netlify)
\`\`\`bash
cd apps/frontend
yarn build
\`\`\`

### Backend (Heroku/Railway/DigitalOcean)
\`\`\`bash
yarn build:api
# Deploy dist/apps/api/
\`\`\`

### Environment Variables for Production
Don't forget to set the same environment variables in your production environment.

## 🐛 Troubleshooting

### Common Issues

1. **"Auth0 configuration is incomplete"**
   - Check all environment variables are set correctly
   - Verify Auth0_DOMAIN and AUTH0_AUDIENCE match your Auth0 setup

2. **CORS errors**
   - Ensure frontend URL is in Auth0's allowed origins
   - Check backend CORS configuration in \`apps/api/src/main.ts\`

3. **"Invalid token" errors**
   - Verify JWT audience and issuer match Auth0 configuration
   - Check token expiry and refresh logic

### Debug Mode

\`\`\`bash
# Run backend in debug mode
yarn start:debug
\`\`\`

## 📚 Learn More

- [Auth0 Documentation](https://auth0.com/docs)
- [Next.js Auth0 SDK](https://github.com/auth0/nextjs-auth0)
- [NestJS Authentication](https://docs.nestjs.com/security/authentication)
- [NestJS Monorepo](https://docs.nestjs.com/cli/monorepo)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if necessary
5. Submit a pull request

## 📄 License

This project is licensed under the UNLICENSED License.