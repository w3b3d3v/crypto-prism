"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import Image from "next/image";
import { Button, Sheet, SheetTrigger, SheetContent } from "@/components/ui";

import { NAVIGATION_ITEMS } from "@/lib/constants";
import { NavBarDropdownMenu } from "./nav-bar-dropdown-menu";
import SearchCommand from "../search/search-command";

export const NavBar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 flex h-16 items-center gap-4 border-b px-4 md:px-6 ${
        isScrolled ? "bg-background/70 backdrop-blur-md" : "bg-background"
      }`}
    >
      <nav className="hidden w-full flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <div className="flex items-center gap-2 text-lg font-semibold md:text-base">
          <Image
            src="/images/logo-weever-black.svg"
            alt="Weever Logo"
            width={100}
            height={24}
            className="dark:hidden"
          />
          <Image
            src="/images/logo-weever.svg"
            alt="Weever Logo"
            width={100}
            height={24}
            className="hidden dark:block"
          />
          <span className="sr-only">Weever</span>
        </div>
        {NAVIGATION_ITEMS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={`transition-colors hover:text-foreground ${
              pathname.startsWith(item.href)
                ? "font-bold text-foreground"
                : "text-muted-foreground"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="shrink-0 md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>

        <SheetContent side="left">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="#"
              className="flex items-center gap-2 text-lg font-semibold"
            >
              <Image
                src="/images/logo-weever-black.svg"
                alt="Weever Logo"
                width={100}
                height={24}
                className="dark:hidden"
              />
              <Image
                src="/images/logo-weever.svg"
                alt="Weever Logo"
                width={100}
                height={24}
                className="hidden dark:block"
              />
              <span className="sr-only">Weever</span>
            </Link>

            {NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>

      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <SearchCommand />
        <NavBarDropdownMenu isOpen={isOpen} setIsOpen={setIsOpen} />
      </div>
    </header>
  );
};
