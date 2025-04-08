"use client";
import { TopLoadingBar } from "@/components/ui";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsLoading(true);
    const timeout = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timeout);
  }, [pathname]);

  return (
    <>
      <TopLoadingBar isLoading={isLoading} color="hsl(24, 95%, 53%)" />
      {children}
    </>
  );
}
