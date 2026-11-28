import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySignedSessionToken } from "@/lib/session";

const SESSION_COOKIE = "admin_session";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const session = request.cookies.get(SESSION_COOKIE);
  const isAuthenticated = await verifySignedSessionToken(session?.value);

  // 1. Protect admin builder and dashboard routes
  if (pathname.startsWith("/admin") && 
      !pathname.startsWith("/admin/setup") && 
      pathname !== "/admin") {
    
    if (!isAuthenticated) {
      const url = new URL("/admin", request.url);
      return NextResponse.redirect(url);
    }
  }

  // 2. Redirect logged-in users away from the login page
  if (pathname === "/admin" && isAuthenticated) {
    const url = new URL("/admin/dashboard", request.url);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    "/admin/:path*",
  ],
};
