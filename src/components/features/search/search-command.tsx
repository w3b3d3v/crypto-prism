"use client";
import { usePathname } from "next/navigation";
import { SourcesSearchCommand } from "./sources-search-command";
import { HomeSearchCommand } from "./home-search-command";
import { ChatHistorySearchCommand } from "./chats-history";

export const SearchCommand = () => {
  const pathname = usePathname();

  if (pathname.startsWith("/sources")) {
    return <SourcesSearchCommand />;
  }

  if (pathname.startsWith("/chat")) {
    return <ChatHistorySearchCommand />;
  }

  return <HomeSearchCommand />;
};

export default SearchCommand;
