
import { NextResponse } from "next/server";

// Tenant resolution: custom header, query, or subdomain.
// Examples: agency-demo.luxor9.com, x-tenant-slug: agency-demo
export function middleware(request) {
  const host = request.headers.get("host") || "";
  const subdomain = host.split(".")[0];
  const headerTenant = request.headers.get("x-tenant-slug");
  const queryTenant = request.nextUrl.searchParams.get("tenant");
  const tenant = headerTenant || queryTenant || (subdomain && !["www", "localhost"].includes(subdomain) ? subdomain : "luxor9");
  const response = NextResponse.next();
  response.headers.set("x-luxor-tenant", tenant);
  return response;
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.svg|manifest.json).*)"] };
