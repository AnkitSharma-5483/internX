import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = await getToken({ req });

  const { pathname } = req.nextUrl;

  // Not logged in
  if (!token) {
    return NextResponse.redirect(new URL("/LogIn", req.url));
  }

  // Employer only page
  if (pathname.startsWith("/Jobpost") && token.role !== "employee") {
    return NextResponse.redirect(new URL("/unauthorized", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/profile/:path*", "/Jobpost/:path*"],
};
