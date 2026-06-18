import type { NextAuthConfig } from "next-auth";

// Edge-compatible config — no Prisma, no bcrypt, no Node.js-only modules.
// Used by middleware.ts to validate JWT sessions without hitting the database.
export const authConfig = {
  providers: [],
  session: { strategy: "jwt" },
  pages: { signIn: "/admin/login" },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const { pathname } = nextUrl;

      if (!pathname.startsWith("/admin")) return true;
      if (pathname === "/admin/login") return true;

      if (auth?.user) return true;

      // Not authenticated — redirect to login with callbackUrl
      const loginUrl = new URL("/admin/login", nextUrl.origin);
      loginUrl.searchParams.set("callbackUrl", nextUrl.href);
      return Response.redirect(loginUrl);
    },
  },
} satisfies NextAuthConfig;
