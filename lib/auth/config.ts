import type { NextAuthConfig } from "next-auth";

/**
 * NextAuth configuration scaffold.
 * Wire credentials or SSO providers when authentication is implemented.
 */
export const authConfig = {
  providers: [],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    authorized({ auth }) {
      return !!auth?.user;
    },
  },
} satisfies NextAuthConfig;
