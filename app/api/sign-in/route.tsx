import { prisma } from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { generateOpaqueToken } from "@/utils/generateOpaqueToken";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  // Find user by email
  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      UserRoleMap: {
        include: {
          role: true,
        },
      },
    },
  });

  // If user not found or password doesn't match
  if (!user) {
    return NextResponse.json({ message: "Invalid email or password", status: 401 }, { status: 401 });
  }

  // Compare password
  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    return NextResponse.json({ message: "Invalid email or password", status: 401 }, { status: 401 });
  }

  // Extract roles for the user
  const roles = user.UserRoleMap.map((userRole) => ({
    id: userRole.role.id,
    name: userRole.role.name,
    label: userRole.role.label,
  }));
  console.log(roles);
  // Return user data without password
  const { password: _, ...userData } = user;

  // Generate OpaqueToken
  const opaqueToken = generateOpaqueToken();

  // Save the Session Token in DB => State Full
  const session = await prisma.session.create({
    data: {
      userId: user.id,
      token: opaqueToken,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  // Set UserId in cookies
  const cookieStore = await cookies();
  cookieStore.set("userId", JSON.stringify(session.userId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 1 day
    path: "/",
  });

  cookieStore.set("roles", JSON.stringify(roles), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24, // 1 day
    path: "/",
  });

  // Determine redirect URL based on user role
  let redirectUrl = "/developer/dashboard";

  if (roles.some((role) => ["Admin", "Super Admin"].includes(role.name))) {
    redirectUrl = "/admin/dashboard";
  } else if (roles.some((role) => role.name === "Supervise")) {
    redirectUrl = "/supervisor/dashboard";
  }

  return NextResponse.json({
    message: "Login successful",
    data: {
      ...userData,
      roles,
      token: session,
    },
    redirectUrl,
    status: 200,
  });
}
