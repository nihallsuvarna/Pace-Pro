import { NextRequest, NextResponse } from 'next/server';
import { withRole, JWTPayload } from '@/middleware/auth';

async function handler(request: NextRequest, user: JWTPayload) {
  return NextResponse.json({
    message: 'Developer route accessed successfully',
    user: {
      id: user.id,
      email: user.email,
      roles: user.roles
    },
    status: 200
  });
}

// This route is only accessible to users with the 'Developer' role
export const GET = withRole(handler, ['Developer']);