import { NextResponse, type NextRequest } from "next/server";

const PRIMARY_HOST = "skybridge-bpo.com";
const LEGACY_HOSTS = new Set([
  "skybridgebposolutions.com",
  "www.skybridgebposolutions.com",
]);
const LEGACY_PATHS: Record<string, string> = {
  "/case-studies": "/insights",
  "/human-resources": "/solutions/eor-workforce",
  "/customer-support-services": "/solutions/bpo-services",
  "/virtual-assistance-services": "/solutions/bpo-services",
  "/digital-marketing": "/solutions/bpo-services",
  "/5-ways-bpo-can-transform-your-customer-service": "/insights",
};

export function proxy(request: NextRequest) {
  const url = new URL(request.url);
  const hostname = request.nextUrl.hostname.toLowerCase();

  if (LEGACY_HOSTS.has(hostname)) {
    url.protocol = "https:";
    url.hostname = PRIMARY_HOST;
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  if (hostname === `www.${PRIMARY_HOST}`) {
    url.protocol = "https:";
    url.hostname = PRIMARY_HOST;
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  const normalizedPath = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const destinationPath = LEGACY_PATHS[normalizedPath];
  if (destinationPath) {
    url.pathname = destinationPath;
    return NextResponse.redirect(url, 301);
  }

  if (
    request.nextUrl.pathname !== "/" &&
    request.nextUrl.pathname !== normalizedPath
  ) {
    url.pathname = normalizedPath;
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
