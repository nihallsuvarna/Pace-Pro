import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function checkUserSession(request: NextRequest) {
  try {
    // Check if User Id exists in cookies
    const userId = request.cookies.get("userId")?.value;
    console.log(userId, "token");

    // Check the session of the User
    const session = await prisma.session.findFirst({
      where: { userId: Number(userId) },
    });
    console.log(session, "session");
    // return if session does not exists
    if (!session) {
      return null;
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
      return null;
    }

    // Return user data without password
    const { password: _, ...userData } = user;

    return userData;
  } catch (error) {
    console.log(error);
    return null;
  }
}
