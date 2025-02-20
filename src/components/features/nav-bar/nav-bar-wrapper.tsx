"use client";
import { usePathname } from "next/navigation";
import { NavBar } from "@/components/features/nav-bar/nav-bar";

export const NavBarWrapper = () => {
  const pathname = usePathname();

  if (pathname.endsWith("/")) {
    return null;
  }

  return <NavBar />;
};
