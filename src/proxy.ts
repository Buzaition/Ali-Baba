import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  if (
    pathname === "/" || 
    (!pathname.startsWith("/ar") && !pathname.startsWith("/en") && !pathname.startsWith("/_next") && !pathname.startsWith("/assets"))
  ) {
    return NextResponse.redirect(new URL("/ar", request.url));
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
