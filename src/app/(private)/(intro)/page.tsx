"use client";
import { Button, TextGenerateEffect } from "@/components/ui";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import BlurOverlay from "@/components/ui/blur-overlay";
import { useRouter } from "next/navigation";

const IntroPage = () => {
  const router = useRouter();

  const handleGetStarted = () => {
    const audio = new Audio("/sounds/success.mp3");
    audio.play().catch((error) => console.error("Error playing sound:", error));

    router.push("/insights");
  };

  return (
    <>
      <BackgroundGradientAnimation>
        <div className="flex flex-col absolute z-50 inset-0 items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl">
          <p className="bg-clip-text text-transparent drop-shadow-2xl bg-gradient-to-b from-white/80 to-white/50">
            Welcome to CryptoPrism
          </p>

          <div className="max-w-4xl text-lg mt-6 space-y-10">
            <TextGenerateEffect
              words="CryptoPrism transforms how research teams monitor digital content by
            automatically tracking YouTube channels, delivering concise
            summaries and extracting high-value insights without the endless
            scrolling."
            />

            <Button
              className="mt-10 pointer-events-auto"
              onClick={handleGetStarted}
            >
              Get Started
            </Button>
          </div>
        </div>
      </BackgroundGradientAnimation>

      <BlurOverlay blurAmount={50} className="z-10" />
    </>
  );
};

export default IntroPage;
