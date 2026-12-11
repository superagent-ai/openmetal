import { siteGuard } from "@superagent-labs/site-guard";
import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

// Supabase refreshes the session only where it is needed, as before.
function needsSession(pathname: string) {
  return pathname === "/login" || pathname === "/dashboard" || pathname.startsWith("/dashboard/");
}

// Superagent Site Guard serves decoys to scanners and AI attack agents and
// runs our own proxy for every request it does not answer. It is off until
// SUPERAGENT_SITE_KEY is set, and passes requests through unchanged if
// Superagent cannot be reached.
export const proxy = siteGuard({
  proxy: (request) => {
    const nextRequest = request as NextRequest;
    return needsSession(nextRequest.nextUrl.pathname) ? updateSession(nextRequest) : undefined;
  },
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
