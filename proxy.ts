// import { auth } from "./server/auth";
// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export const proxy = auth((req) => {
//   const isLoggedIn = !!req.auth;
//   const { nextUrl } = req;

//   const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth");
//   const isAuthRoute = ["/login", "/signup"].includes(nextUrl.pathname);
//   const isPublicRoute = ["/", "/jobs"].includes(nextUrl.pathname);

//   if (isApiAuthRoute) return NextResponse.next();

//   //  If user tries to access login/signup while logged in
//   if (isAuthRoute) {
//     if (isLoggedIn) {
//       return NextResponse.redirect(new URL("/dashboard", nextUrl));
//     }
//     return NextResponse.next();
//   }

//   //  Block unauthenticated access
//   if (!isLoggedIn && !isPublicRoute) {
//     return NextResponse.redirect(new URL("/login", nextUrl));
//   }

//   //  Role-based protection (ADD HERE)
//   if (
//     nextUrl.pathname.startsWith("/admin") &&
//     req.auth?.user.role === "APPLICANT"
//   ) {
//     return NextResponse.redirect(new URL("/dashboard", nextUrl));
//   }

//   return NextResponse.next();
// });

// export const config = {
//   matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
// };

import { auth } from "./server/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const proxy = auth((req: NextRequest & { auth?: any }) => {
  const isLoggedIn = !!req.auth;
  const { nextUrl } = req;
  const role = req.auth?.user?.role;

  const pathname = nextUrl.pathname;

  const isApiAuthRoute = pathname.startsWith("/api/auth");
  const isAuthRoute = ["/login", "/signup"].includes(pathname);
  const isPublicRoute = ["/", "/jobs"].includes(pathname);

  // Applicant-only routes
  const isApplicantRoute = [
    "/dashboard",
    "/apply",
    "/jobs",
    "/settings",
  ].includes(pathname);

  // Always allow NextAuth API
  if (isApiAuthRoute) return NextResponse.next();

  //  Prevent logged-in users from accessing login/signup
  if (isAuthRoute) {
    if (isLoggedIn) {
      const redirectPath = role === "APPLICANT" ? "/dashboard" : "/admin";
      return NextResponse.redirect(new URL(redirectPath, nextUrl));
    }
    return NextResponse.next();
  }

  // Block unauthenticated users
  if (!isLoggedIn && !isPublicRoute) {
    return NextResponse.redirect(new URL("/login", nextUrl));
  }

  // Admin/HOD should NOT access applicant routes
  if (isLoggedIn && (role === "ADMIN" || role === "HOD") && isApplicantRoute) {
    return NextResponse.redirect(new URL("/admin", nextUrl));
  }

  // Applicants cannot access admin routes
  if (isLoggedIn && role === "APPLICANT" && pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
