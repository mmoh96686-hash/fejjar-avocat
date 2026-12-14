import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skip API routes, Next internals, the Keystatic admin and static files (images, favicon, etc.)
  matcher: ["/((?!api|_next|_vercel|keystatic|admin|.*opengraph-image|.*\\..*).*)"],
};
