"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DialogTitle } from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  DialogContent,
  Button,
  Badge,
} from "@/components/ui";
import {
  COMMAND_NAVIGATION_ITEMS,
  CommandNavigationItems,
} from "@/lib/constants";

export const HomeSearchCommand = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="ml-auto flex justify-between gap-1 text-muted-foreground sm:w-[300px] md:w-[200px] lg:w-[230px]"
      >
        <span className="text-sm">Commands</span>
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
            <DialogTitle>Search</DialogTitle>
          </VisuallyHidden>
          <Command>
            <CommandInput placeholder="Type a command or search..." />

            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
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
