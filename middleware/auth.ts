import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";
import { checkUserSession } from "@/lib/auth";

export interface JWTPayload {
  id: string;
  email: string;
  UserRoleMap: Array<{
    id: string;
    name: string;
    label: string;
    createdAt: number;
    updatedAt: number;
  }>;
  createdAt: number;
  updatedAt: number;
  role: Array<{
    id: number;
    name: string;
    label: string;
  }> | null;
}

/**
 * Auth to verify the JWT Token
 * @param request
 * @returns as JWTPayload | null
 */
export async function verifyJWT(request: NextRequest) {
  try {
    // First try to get token from cookies
    let token = request.cookies.get("token")?.value;
    console.log(token, "token");
    // If not in cookies, try to get from Authorization header
    if (!token) {
      token = request.headers.get("Authorization")?.replace("Bearer ", "");
    }

    // If Token not found return null
    if (!token) {
      return null;
    }
    // Decode the Token with secret
    const decodedD = jwt.decode(token, { complete: true });
    console.log(decodedD, "decodedDf");
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback-secret-key") as JWTPayload;
    console.log(decoded, "decoded");
    return decoded;
  } catch (error) {
    console.log(error, "Something went wrong in JWT verification");
    return null;
  }
}
/**
 * Auth to check the User logged In
 * @param handler Function
 * @returns
 */
export function withAuth(handler: (request: NextRequest, user: unknown) => Promise<NextResponse> | NextResponse) {
  return async (request: NextRequest) => {
    // Check if the User is logged In
    const user = await checkUserSession(request);
    console.log(user, "withAuth");
    if (!user) {
      // Return Failure Message if not logged In
      return NextResponse.json({ message: "Unauthorized", status: 401 }, { status: 401 });
    }
    // Return The Function
    return handler(request, user);
  };
}

/**
 * Auth to check the Role to do User as access to?
 * @param handler Function
 * @param requiredRoles
 * @returns
 */
export function withRole(handler: (request: NextRequest, user: JWTPayload) => Promise<NextResponse> | NextResponse, requiredRoles: string[]) {
  return async (request: NextRequest) => {
    // Check if User logged In
    const user = await checkUserSession(request);
    console.log(user, "withRole");
    if (!user) {
      // Return Failure Message if not logged In
      return NextResponse.json({ message: "Unauthorized", status: 401 }, { status: 401 });
    }
    // Check if User as the role
    const hasRequiredRole = user.UserRoleMap.some((role) => requiredRoles.includes(role.role.name));

    if (!hasRequiredRole) {
      // Return Failure Message if as no access to the role
      return NextResponse.json({ message: "Forbidden", status: 403 }, { status: 403 });
    }
    // Return the function
    return handler(request, user as unknown as JWTPayload);
  };
}

export async function verifySession(request: NextRequest) {
  try {
    const userId = request.cookies.get("userId")?.value || "";
    // Check if user id exist in cookies
    if (!userId) {
      return NextResponse.json({ message: "User Id not found in cookies", data: null, status: 404 });
    }
    // Fetch the User session
    const session = await prisma.session.findFirst({
      where: { userId: Number(userId) },
    });

    // Check if User Session exists
    if (!session) {
      return NextResponse.json({ message: "Session not found", data: null, redirectUrl: "/", status: 404 });
    }

    // Fetch User data
    const user = await prisma.user.findFirst({
      where: { id: session.userId },
      include: {
        UserRoleMap: {
          include: {
            role: true,
          },
        },
      },
    });

    // Check if User exists
    if (!user) {
      return NextResponse.json({ message: "User Does not exists", data: null, status: 404 });
    }
    console.log(user, "user");
    // Return the User data
    return user;
  } catch (error) {
    console.log("Something went wrong in verify session", error);
    return NextResponse.json({ message: "Something went wrong in verify", status: 501 });
  }
}
