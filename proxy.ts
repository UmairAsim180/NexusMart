import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// Using the named export 'proxy' to be safe
export const proxy = withAuth(
  function proxy(req) {
    return NextResponse.next();
  },
  {
    pages: {
      signIn: "/login",
    },
  }
);

export const config = { 
  matcher: ["/profile", "/checkout", "/products"] 
};