import { NextResponse } from "next/server";

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const isAuthenticated = request.cookies.get("is_authenticated")?.value === "true";
  const userRole = request.cookies.get("user_role")?.value;
  const isProfileComplete =
    request.cookies.get("is_profile_complete")?.value === "true";

  // 1. If not authenticated, redirect to login
  if (!isAuthenticated) {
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

  // Trainer & Coaching routes
  if (pathname.startsWith("/dashboard/trainer")) {
    const trainerOnlyRoutes = [
      "/dashboard/trainer/clients",
      "/dashboard/trainer/schedule",
    ];

    const isTrainerOnly = trainerOnlyRoutes.some(route => pathname.startsWith(route));

    // If it's a trainer-only route, block regular users
    if (isTrainerOnly && userRole !== "trainer" && userRole !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    
    // If it's the base trainer route or common routes (find, chat), allowed for all authenticated users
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
