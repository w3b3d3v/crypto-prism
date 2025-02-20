import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { FirestoreAdapter } from "@auth/firebase-adapter";
import { Adapter } from "next-auth/adapters";
import { firestore } from "./firestore";
import { db } from "./firebase";

export const { auth, handlers, signIn, signOut } = NextAuth({
  adapter: FirestoreAdapter(firestore) as Adapter,
  pages: {
    signIn: "/sign-in",
  },
  providers: [Google],
  events: {
    createUser: async ({ user }) => {
      const userRef = db.collection("users").doc(user.id as string);
      await userRef.update({ role: "USER" });
    },
  },
});
