# PACE Pro

## Database Setup

### Initialize the Database table

- npx prisma migrate dev --name init

### Seeder

- npx prisma db seed

## Authentication

The application uses JWT (JSON Web Token) for authentication.

### Sign In

To authenticate, send a POST request to `/api/sign-in` with email and password. Upon successful authentication, the API will return a JWT token.

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Protected Routes

To access protected routes, include the JWT token in the Authorization header:

```
Authorization: Bearer your-jwt-token
```

### Middleware

Two middleware functions are available for route protection:

1. `withAuth` - Protects routes requiring authentication
2. `withRole` - Protects routes requiring specific roles

#### Example Usage

```typescript
// Protected route (requires authentication)
export const GET = withAuth(handler);

// Role-protected route (requires 'admin' role)
export const GET = withRole(handler, ['admin']);
```
