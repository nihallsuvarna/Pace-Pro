import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const userId = request.cookies.get("userId");
  const rolesIds = request.cookies.get("roles");

  if (!userId || !rolesIds) {
    return NextResponse.redirect(new URL("/", request.url)); // No user or roles, redirect to home
  }

  const user = JSON.parse(userId.value);
  const roles = JSON.parse(rolesIds.value);

  if (!user || !roles) {
    return NextResponse.redirect(new URL("/", request.url)); // Invalid data, redirect to home
  }

  const userRoles: string[] = roles.map((role: { name: string }) => role.name);

  // Check if the user has a valid role
  if (!userRoles.some((role) => ["Admin", "Supervisor", "Business Analyst", "Developer"].includes(role))) {
    return NextResponse.redirect(new URL("/", request.url)); // Invalid role, redirect to home
  }

  // Redirect based on the user's role
  if (userRoles.includes("Admin")) {
    return NextResponse.redirect(new URL("/admin/dashboard", request.url));
  }
  if (userRoles.includes("Supervisor")) {
    return NextResponse.redirect(new URL("/supervisor/dashboard", request.url));
  }
  if (userRoles.includes("Developer")) {
    return NextResponse.redirect(new URL("/developer/dashboard", request.url));
  }
  if (userRoles.includes("Business Analyst")) {
    return NextResponse.redirect(new URL("/business-analyst/dashboard", request.url));
  }

  // If no role matches, default redirect to home
  return NextResponse.redirect(new URL("/", request.url));
}

export const config = {
  matcher: ["/api/developer/:path*", "/api/admin/:path*", "/api/business-analyst/:path*", "/api/supervisor/:path*"],
};
