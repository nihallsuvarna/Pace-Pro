import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const userId = request.cookies.get("userId")?.value || "";

    // Check if User Id exists
    if (!userId) {
      return NextResponse.json({ message: "User Id not found in Cookies", data: null, status: 404 });
    }

    // Check the session of the User
    const session = await prisma.session.findFirst({
      where: { userId: Number(userId) },
    });
    // return if session does not exists
    if (!session) {
      return NextResponse.json({ message: "Session not found", data: null, status: 404, redirectUrl: "/" });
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

    // Check if user exists
    if (!user) {
      return NextResponse.json({
        message: "User not found",
        data: null,
        redirectUrl: "/",
        status: 404,
      });
    }

    // Return user data without password
    const { password: _, ...userData } = user;

    return NextResponse.json({
      message: "User found",
      data: {
        user: userData,
      },
      status: 201,
    });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: "Something went wrong in Server", data: null, status: 501 });
  }
}
