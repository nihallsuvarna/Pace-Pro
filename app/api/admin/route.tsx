import { NextRequest, NextResponse } from "next/server";
import { withRole, JWTPayload } from "@/middleware/auth";

async function handler(request: NextRequest, user: unknown) {
  console.log("handler");
  return NextResponse.json({
    message: "Admin route accessed successfully",
    user: {
      id: user.id,
      email: user.email,
      roles: user.UserRoleMap,
    },
    status: 200,
  });
}

// This route is only accessible to users with the 'admin' role
export const GET = withRole(handler, ["admin"]);
