import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyJWT, verifySession } from "./middleware/auth";
import { prisma } from "./lib/prisma";
import axios from "axios";
import { checkUserSession } from "./lib/auth";

// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {
  // Get the pathname of the request
  const path = request.nextUrl.pathname;

  // Define public paths that don't require authentication
  const isPublicPath = path === "/" || path === "/sign-in";

  // Get userId from cookies
  const token = request.cookies.get("userId")?.value || "";
  console.log(token, "token");

  // If the path is public and user is already logged in, redirect to appropriate dashboard
  if (isPublicPath && token) {
    try {
      const decoded = await checkUserSession(Number(token));
      console.log(decoded, "main middleware");
      // if (decoded) {
      //   // Check user roles and redirect accordingly
      //   const isAdmin = decoded.roles.some((role) => ["Admin", "Super Admin"].includes(role.name));
      //   const isSupervisor = decoded.roles.some((role) => role.name === "Supervise");
      //   const isDeveloper = decoded.roles.some((role) => role.name === "Developer");

      //   if (isAdmin) {
      //     return NextResponse.redirect(new URL("/admin/dashboard", request.url));
      //   } else if (isSupervisor) {
      //     return NextResponse.redirect(new URL("/supervisor/dashboard", request.url));
      //   } else if (isDeveloper) {
      //     return NextResponse.redirect(new URL("/developer/dashboard", request.url));
      //   }
      // }
      return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    } catch (error) {
      // If token verification fails, continue to public path
      console.log(error);
    }
  }

  // // If the path is not public and user is not logged in, redirect to sign-in
  // if (!isPublicPath && !token) {
  //   return NextResponse.redirect(new URL("/", request.url));
  // }

  // // If the path is for a specific role, check if user has that role
  // if (path.startsWith("/admin") || path.includes("/admin/")) {
  //   try {
  //     const decoded = await verifyJWT(request);
  //     console.log(decoded, "main admin");
  //     if (!decoded || !decoded.roles.some((role) => ["Admin", "Super Admin"].includes(role.name))) {
  //       // If user doesn't have admin role, redirect to appropriate dashboard based on their role
  //       if (decoded) {
  //         const isSupervisor = decoded.roles.some((role) => role.name === "Supervise");
  //         const isDeveloper = decoded.roles.some((role) => role.name === "Developer");

  //         if (isSupervisor) {
  //           return NextResponse.redirect(new URL("/supervisor/dashboard", request.url));
  //         } else if (isDeveloper) {
  //           return NextResponse.redirect(new URL("/developer/dashboard", request.url));
  //         }
  //       }
  //       console.log("logged");
  //       return NextResponse.redirect(new URL("/", request.url));
  //     }
  //   } catch (error) {
  //     console.log(error);
  //     return NextResponse.redirect(new URL("/", request.url));
  //   }
  // }

  // if (path.startsWith("/supervisor") || path.includes("/supervisor/")) {
  //   try {
  //     const decoded = await verifyJWT(request);
  //     console.log(decoded, "main middleware");
  //     if (!decoded || !decoded.roles.some((role) => role.name === "Supervise")) {
  //       // If user doesn't have supervisor role, redirect to appropriate dashboard based on their role
  //       if (decoded) {
  //         const isAdmin = decoded.roles.some((role) => ["Admin", "Super Admin"].includes(role.name));
  //         const isDeveloper = decoded.roles.some((role) => role.name === "Developer");

  //         if (isAdmin) {
  //           return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  //         } else if (isDeveloper) {
  //           return NextResponse.redirect(new URL("/developer/dashboard", request.url));
  //         }
  //       }

  //       return NextResponse.redirect(new URL("/", request.url));
  //     }
  //   } catch (error) {
  //     return NextResponse.redirect(new URL("/", request.url));
  //   }
  // }

  // if (path.startsWith("/developer") || path.includes("/developer/")) {
  //   try {
  //     const decoded = await verifyJWT(request);
  //     console.log(decoded, "main middleware");
  //     if (!decoded || !decoded.roles.some((role) => role.name === "Developer")) {
  //       // If user doesn't have developer role, redirect to appropriate dashboard based on their role
  //       if (decoded) {
  //         const isAdmin = decoded.roles.some((role) => ["Admin", "Super Admin"].includes(role.name));
  //         const isSupervisor = decoded.roles.some((role) => role.name === "Supervise");

  //         if (isAdmin) {
  //           return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  //         } else if (isSupervisor) {
  //           return NextResponse.redirect(new URL("/supervisor/dashboard", request.url));
  //         }
  //       }

  //       return NextResponse.redirect(new URL("/", request.url));
  //     }
  //   } catch (error) {
  //     return NextResponse.redirect(new URL("/", request.url));
  //   }
  // }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ["/", "/sign-in", "/admin/:path*", "/supervisor/:path*", "/developer/:path*"],
};
