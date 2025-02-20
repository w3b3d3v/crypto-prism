"use server";
import { signIn } from "@/lib/auth";

export async function googleSignIn() {
  const googleSignIn = signIn("google", {
    redirectTo: "/?intro=true",
  });

  return googleSignIn;
}
