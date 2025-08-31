import { NextRequest, NextResponse } from 'next/server';
import { withAuth, JWTPayload } from '@/middleware/auth';

async function handler(request: NextRequest, user: JWTPayload) {
  return NextResponse.json({
    message: 'Protected route accessed successfully',
    user: {
      id: user.id,
      email: user.email,
      roles: user.roles
    },
    status: 200
  });
}

export const GET = withAuth(handler);