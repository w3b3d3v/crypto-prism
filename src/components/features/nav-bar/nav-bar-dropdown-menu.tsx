import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui";
import { getInitials } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { handleSignOut } from "@/modules/login/server/sign-out";

type NavBarDropdownMenuProps = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

export const NavBarDropdownMenu = ({
  isOpen,
  setIsOpen,
}: NavBarDropdownMenuProps) => {
  const { theme, setTheme } = useTheme();
  const session = useSession();

  const user = session.data?.user;

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Avatar className="flex justify-center items-center size-9 cursor-pointer rounded-full border">
          <AvatarImage
            src={user?.image || ""}
            alt="user avatar"
            className="rounded-full object-cover"
          />
          <AvatarFallback className="rounded-full">
            {getInitials(user?.name || "")}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuLabel className="h-6">
          {user?.name || ""}
        </DropdownMenuLabel>
        <p className="text-xs text-muted-foreground px-2">
          {user?.email || ""}{" "}
        </p>
        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link
            href="/settings"
            className="w-full cursor-pointer"
            onClick={() => setIsOpen(false)}
          >
            Settings
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <>Light Mode</> : <>Dark Mode</>}
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() => {
            document.cookie =
              "intro=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            handleSignOut();
          }}
        >
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
