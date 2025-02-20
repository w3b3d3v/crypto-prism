"use client";
import { usePathname } from "next/navigation";
import { SourcesSearchCommand } from "./sources-search-command";
import { HomeSearchCommand } from "./home-search-command";

export const SearchCommand = () => {
  const pathname = usePathname();

  if (pathname.startsWith("/sources")) {
    return <SourcesSearchCommand />;
  }

  return <HomeSearchCommand />;
};

export default SearchCommand;
