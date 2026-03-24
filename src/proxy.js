import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;
  const userRole = request.cookies.get("user_role")?.value;
  const isProfileComplete =
    request.cookies.get("is_profile_complete")?.value === "true";

  // 1. If no token, redirect to login
  if (!token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. If authenticated but profile not complete, redirect to onboarding
  if (!isProfileComplete && pathname !== "/onboarding") {
    return NextResponse.redirect(new URL("/onboarding", request.url));
  }

  // 3. If profile IS complete and trying to go to onboarding, redirect to dashboard
  if (isProfileComplete && pathname === "/onboarding") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 4. Role-based Authorization
  // Admin only routes
  if (pathname.startsWith("/dashboard/admin") && userRole !== "admin") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Trainer routes (Trainers and Admins allowed)
  if (
    pathname.startsWith("/dashboard/trainer") &&
    userRole !== "trainer" &&
    userRole !== "admin"
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/settings/:path*",
    "/onboarding",
    "/community/:path*",
  ],
};
