import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc/client";
import { toast } from "sonner";

type DeleteConfirmationDialogProps = {
  open: boolean;
  itemId: string;
  onOpenChange: (open: boolean) => void;
};

export const DeleteSource = ({
  open,
  onOpenChange,
  itemId,
}: DeleteConfirmationDialogProps) => {
  const utils = trpc.useUtils();

  const deleteSource = trpc.sources.delete.useMutation({
    onSuccess: () => {
      utils.sources.getAll.invalidate();
      toast.success("Source deleted successfully");
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleOpenChange = (newOpenState: boolean) => {
    if (!newOpenState) {
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Confirmation</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete this item? This action cannot be
            undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="ghost"
            onClick={() => handleOpenChange(false)}
            disabled={deleteSource.isPending}
          >
            Cancelar
          </Button>
          <Button
            variant="destructive"
            isLoading={deleteSource.isPending}
            onClick={() => deleteSource.mutate({ id: itemId })}
          >
            Excluir
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
