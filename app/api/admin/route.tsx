import { NextRequest, NextResponse } from "next/server";
import { withRole, JWTPayload, withAuth } from "@/middleware/auth";

async function handler(request: NextRequest, user: unknown | JWTPayload) {
  console.log("handler", user);

  if (user === null) {
    return NextResponse.json({ message: "Unauthorized", status: 401 }, { status: 401 });
  }

  const { id, email, UserRoleMap } = user as JWTPayload;
  const roles = UserRoleMap.map((role) => role.name);

  return NextResponse.json({
    message: "Admin route accessed successfully",
    user: {
      id,
      email,
      roles,
    },
    status: 200,
  });
}

// This route is only accessible to users with the 'admin' role
export const GET = withAuth(handler);
