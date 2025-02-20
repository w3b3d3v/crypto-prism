import React, { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";
import { Channel } from "@/types/channel";
import { TableSkeleton } from "./table-skeleton";
import { DeleteSource } from "./delete-source";
import { formatDate, formatStatusLabel, getBadgeVariant } from "@/lib/utils";
import { EditSource } from "./edit-source";

type SourcesTableProps = {
  data: Channel[];
  isPending?: boolean;
};

export const SourcesTable = ({ data, isPending }: SourcesTableProps) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<Channel | null>(null);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>YouTube</CardTitle>
          <CardDescription>Manage your channels</CardDescription>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Platform</TableHead>
                <TableHead>Channel</TableHead>
                <TableHead>Channel ID</TableHead>
                <TableHead>URL</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">
                  Updated at
                </TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>

            {isPending ? (
              <TableSkeleton />
            ) : data.length === 0 ? (
              <TableBody>
                <TableRow>
                  <TableCell colSpan={7} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              </TableBody>
            ) : (
              <TableBody>
                {data.map((source) => (
                  <TableRow key={source.id}>
                    <TableCell>
                      {source.platform === "YOUTUBE"
                        ? "YouTube"
                        : source.platform}
                    </TableCell>

                    <TableCell className="font-medium">
                      {source.title}
                    </TableCell>

                    <TableCell>{source.channel_id || "---"}</TableCell>

                    <TableCell>{source.url}</TableCell>

                    <TableCell>
                      <Badge variant={getBadgeVariant(source.status)}>
                        {formatStatusLabel(source.status)}
                      </Badge>
                    </TableCell>

                    <TableCell className="hidden md:table-cell">
                      {formatDate(
                        source.updated_at._seconds,
                        source.updated_at._nanoseconds
                      )}
                    </TableCell>

                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            aria-haspopup="true"
                            size="icon"
                            variant="ghost"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedItem(source);
                              document.dispatchEvent(
                                new KeyboardEvent("keydown", { key: "Escape" })
                              );
                              setTimeout(() => setEditDialogOpen(true), 0);
                            }}
                          >
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedItemId(source.id);
                              document.dispatchEvent(
                                new KeyboardEvent("keydown", { key: "Escape" })
                              );
                              setTimeout(() => setDeleteDialogOpen(true), 0);
                            }}
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            )}
          </Table>
        </CardContent>

        <CardFooter>
          <div className="text-xs text-muted-foreground">
            Showing <strong>{data.length}</strong> result
            {data.length !== 1 && "s"}
          </div>
        </CardFooter>
      </Card>

      <DeleteSource
        itemId={selectedItemId || ""}
        open={deleteDialogOpen}
        onOpenChange={(open) => {
          setDeleteDialogOpen(open);
          if (!open) {
            setSelectedItemId(null);
          }
        }}
      />

      <EditSource
        item={selectedItem || undefined}
        open={editDialogOpen}
        onOpenChange={(open) => {
          setEditDialogOpen(open);
          if (!open) {
            setSelectedItem(null);
          }
        }}
      />
    </>
  );
};
