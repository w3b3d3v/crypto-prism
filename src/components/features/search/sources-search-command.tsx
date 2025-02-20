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
import { PlusCircle, File } from "lucide-react";
import { trpc } from "@/lib/trpc/client";
import {
  COMMAND_NAVIGATION_ITEMS,
  CommandNavigationItems,
} from "@/lib/constants";

export const SourcesSearchCommand = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data, isPending } = trpc.sources.getAll.useQuery();
  const [search, setSearch] = useState("");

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

  const filteredSources = (data || []).filter((source) =>
    source.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="ml-auto flex justify-between gap-1 text-muted-foreground sm:w-[300px] md:w-[200px] lg:w-[230px]"
      >
        <span className="text-sm">Search sources...</span>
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
            <DialogTitle>Search Sources</DialogTitle>
          </VisuallyHidden>
          <Command>
            <CommandInput
              placeholder="Type to search sources..."
              value={search}
              onValueChange={(value) => setSearch(value)}
            />

            <CommandList>
              {isPending && <CommandEmpty>Loading sources...</CommandEmpty>}
              {error && <CommandEmpty>Error loading sources.</CommandEmpty>}
              {!isPending && filteredSources.length === 0 && (
                <CommandEmpty>No sources found.</CommandEmpty>
              )}

              {!isPending && filteredSources.length > 0 && (
                <CommandGroup heading="Sources">
                  {filteredSources.map((source) => (
                    <CommandItem
                      key={source.id}
                      onSelect={() => {
                        setOpen(false);
                        router.push(`/sources/?id=${source.id}`);
                      }}
                      className="cursor-pointer"
                    >
                      <File />
                      <span className="">{source.title}</span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}

              <CommandSeparator />

              <CommandGroup heading="Actions">
                <CommandItem
                  onSelect={() => {
                    setOpen(false);
                    router.push("/sources?add=true");
                  }}
                  className="cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                  New source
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
