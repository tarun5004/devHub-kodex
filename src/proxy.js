import { NextResponse } from "next/server";

export default async function middleware(req) {
  const token = req.cookies.get("accessToken");
  const pathname = req.nextUrl.pathname;

  const isSignInPage = pathname === "/auth/sign-in";
  const isSignUpPage = pathname === "/auth/sign-up";

  if ((isSignInPage || isSignUpPage) && token) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/auth/:path*", "/dashboard/:path*", "/"],
};
