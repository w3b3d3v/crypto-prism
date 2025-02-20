import getSession from "@/lib/get-session";
import { redirect } from "next/navigation";

const Layout = async ({ children }: { children: React.ReactNode }) => {
  const session = await getSession();

  if (session) redirect("/");

  return <>{children}</>;
};

export default Layout;
