import { redirect } from "next/navigation";
import getSession from "@/lib/get-session";
import { NavBarWrapper } from "@/components/features/nav-bar/nav-bar-wrapper";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const session = await getSession();

  if (!session) redirect("/sign-in");

  return (
    <div className="min-h-screen min-w-screen bg-muted/40">
      <div className="fixed top-0 w-full z-50">
        <NavBarWrapper />
      </div>

      <main className="flex flex-1 flex-col">{children}</main>
    </div>
  );
};

export default Layout;
