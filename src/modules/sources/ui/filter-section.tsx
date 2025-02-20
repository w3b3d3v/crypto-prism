"use client";
import { ListFilter } from "lucide-react";
import { useSearchParams, usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { trpc } from "@/lib/trpc/client";

import {
  Button,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  Badge,
} from "@/components/ui";
import { SourcesTable } from "./sources-table";
import { CreateSource } from "./create-source";

export const FilterSection = () => {
  const [selectedStatusFilters, setSelectedStatusFilters] = useState<string[]>(
    []
  );
  const { data, isPending } = trpc.sources.getAll.useQuery();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const queryId = searchParams.get("id");

  const handleStatusFilterChange = (status: string, isChecked: boolean) => {
    if (isChecked) {
      setSelectedStatusFilters((prev) => [...prev, status]);
    } else {
      setSelectedStatusFilters((prev) =>
        prev.filter((item) => item !== status)
      );
    }
  };

  const clearFilters = () => {
    setSelectedStatusFilters([]);
    if (queryId) {
      router.push(pathname);
    }
  };

  const filteredData = queryId
    ? data?.filter((source) => source.id === queryId)
    : data?.filter((source) => {
        if (selectedStatusFilters.length === 0) return true;
        return selectedStatusFilters.includes(source.status);
      });

  return (
    <Tabs defaultValue="all">
      <div className="flex items-center">
        <TabsList className="gap-4 items-center justify-center">
          <TabsTrigger className="px-4" value="all">
            All
          </TabsTrigger>
        </TabsList>

        <div className="ml-auto flex items-center gap-2">
          {(queryId || selectedStatusFilters.length > 0) && (
            <Badge
              variant="pending"
              className="cursor-pointer"
              onClick={clearFilters}
            >
              Clear filters
            </Badge>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1">
                <ListFilter className="h-3.5 w-3.5" />
                <span className="sm:whitespace-nowrap font-semibold">
                  Filter
                </span>
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Filter by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={selectedStatusFilters.includes("ACTIVE")}
                onSelect={(event) => event.preventDefault()}
                onCheckedChange={(checked) =>
                  handleStatusFilterChange("ACTIVE", checked as boolean)
                }
              >
                Active
              </DropdownMenuCheckboxItem>

              <DropdownMenuCheckboxItem
                checked={selectedStatusFilters.includes("INACTIVE")}
                onSelect={(event) => event.preventDefault()}
                onCheckedChange={(checked) =>
                  handleStatusFilterChange("INACTIVE", checked as boolean)
                }
              >
                Inactive
              </DropdownMenuCheckboxItem>

              <DropdownMenuCheckboxItem
                checked={selectedStatusFilters.includes("PENDING")}
                onSelect={(event) => event.preventDefault()}
                onCheckedChange={(checked) =>
                  handleStatusFilterChange("PENDING", checked as boolean)
                }
              >
                Pending
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <CreateSource />
        </div>
      </div>

      <TabsContent value="all">
        <SourcesTable data={filteredData || []} isPending={isPending} />
      </TabsContent>
    </Tabs>
  );
};
