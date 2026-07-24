import NextAuth from "next-auth";

import { authConfig } from "./config";

/**
 * NextAuth instance — ready for provider and adapter integration.
 * @see https://authjs.dev/getting-started/installation
 */
export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
