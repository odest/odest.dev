import { NextResponse, userAgent } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const { device } = userAgent(request)
  const isMobileHint = request.headers.get("sec-ch-ua-mobile") === "?1"
  const isMobile = device.type === "mobile" || isMobileHint

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-is-mobile", isMobile ? "true" : "false")

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
