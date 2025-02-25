"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DialogTitle } from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  DialogContent,
  Button,
  Badge,
  CommandSeparator,
} from "@/components/ui";
import { MessageSquareText, MessageSquareDiff } from "lucide-react";
import { trpc } from "@/lib/trpc/client";
import {
  COMMAND_NAVIGATION_ITEMS,
  CommandNavigationItems,
} from "@/lib/constants";
import { type Chat } from "@/types/chat";

export const ChatHistorySearchCommand = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const { data, isPending } = trpc.chat.getUserChats.useQuery();

  const error = false;

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const filteredChats = ((data?.chats || []) as Chat[]).filter((chat) =>
    chat.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="ml-auto flex justify-between gap-1 text-muted-foreground sm:w-[300px] md:w-[200px] lg:w-[230px]"
      >
        <span className="text-sm">Chat history...</span>
        <div className="flex gap-1 items-center">
          <Badge
            variant="outline"
            className="px-2 py-0 text-xs font-mono h-5 text-muted-foreground"
          >
            {navigator.platform.includes("Mac") ? "⌘" : "ctrl"} k
          </Badge>
        </div>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0">
          <VisuallyHidden>
            <DialogTitle>Chat History</DialogTitle>
          </VisuallyHidden>
          <Command>
            <CommandInput
              placeholder="Type to search chats..."
              value={search}
              onValueChange={(value) => setSearch(value)}
            />

            <CommandList>
              {isPending && <CommandEmpty>Loading chats...</CommandEmpty>}
              {error && <CommandEmpty>Error loading chats.</CommandEmpty>}
              {!isPending && filteredChats.length === 0 && (
                <CommandEmpty>No chats found.</CommandEmpty>
              )}

              {!isPending && filteredChats.length > 0 && (
                <CommandGroup heading="Chats">
                  {filteredChats.map((chat) => (
                    <CommandItem
                      key={chat.id}
                      onSelect={() => {
                        setOpen(false);
                        router.push(`/chat/${chat.id}`);
                      }}
                      className="cursor-pointer"
                    >
                      <MessageSquareText className="w-4 h-4 mr-2" />
                      <span className="">{chat.title || "Untitled chat"}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}

              <CommandSeparator />

              <CommandGroup heading="Actions">
                <CommandItem
                  onSelect={() => {
                    setOpen(false);
                    router.push("/chat/new");
                  }}
                  className="cursor-pointer"
                >
                  <MessageSquareDiff className="size-4 mr-2" />
                  New chat
                </CommandItem>
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading="Navigation">
                {COMMAND_NAVIGATION_ITEMS.map(
                  (item: CommandNavigationItems) => (
                    <CommandItem
                      key={item.label}
                      onSelect={() => {
                        setOpen(false);
                        router.push(item.href);
                      }}
                      className="cursor-pointer"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      <span>{item.label}</span>
                    </CommandItem>
                  )
                )}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </CommandDialog>
    </>
  );
};
