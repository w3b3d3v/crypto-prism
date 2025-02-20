"use client";
import Image from "next/image";

import { BackgroundBeams, Button } from "@/components/ui";
import { googleSignIn } from "@/modules/login/server/sign-in";

const SignInPage = () => {
  return (
    <div className="h-screen w-screen bg-black relative flex flex-col antialiased">
      <div className="flex-1 flex flex-col items-center justify-center relative z-20">
        <div className="max-w-2xl mx-auto p-4">
          <h1 className="relative z-10 text-lg md:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 text-center font-sans font-bold">
            CryptoPrism
          </h1>

          <p className="text-neutral-400 max-w-lg mx-auto mt-3 mb-3 text-sm text-center relative z-10">
            Refracting Crypto Chaos into Clear Signals
          </p>

          <Button
            onClick={googleSignIn}
            className="w-full h-10 mt-4 rounded-full backdrop-blur-sm bg-white/5 hover:bg-white/10 text-white"
          >
            <Image
              src="/images/google-logo.png"
              alt="Google"
              width={20}
              height={20}
            />
            Sign in with Google
          </Button>
        </div>
      </div>

      <div className="pb-8 flex flex-col items-center relative z-20">
        <div className="h-px w-[30%] bg-gradient-to-r from-transparent via-neutral-500 to-transparent mb-4" />
        <p className="text-neutral-500 text-sm">
          © 2025 CryptoPrism - all rights reserved.
        </p>
      </div>

      <BackgroundBeams className="z-10" />
    </div>
  );
};

export default SignInPage;
