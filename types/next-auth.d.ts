import { DefaultSession } from "next-auth";

enum Role {
  SUPER_ADMIN,
  ADMIN,
  USER,
}

declare module "next-auth" {
  interface Session {
    user: {
      role: Role;
      organizationId?: string;
    } & DefaultSession["USER"];
  }

  interface User {
    role: Role;
    organizationId?: string | null;
  }
}
