import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { Paths } from "./contants";

export function middleware(request: NextRequest) {
  const params = new URLSearchParams(request.url);
  // console.log(params.entries);
  return NextResponse.redirect(
    Paths.Frontend.HOME.href + "/" + (params.get("redirect") ?? "")
  );
}

export const config = {
  matcher: "/login",
};
