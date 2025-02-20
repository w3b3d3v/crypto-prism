import { Save } from "lucide-react";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { trpc } from "@/lib/trpc/client";
import { toast } from "sonner";
import { z } from "zod";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  Input,
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui";

const editSourceSchema = z.object({
  title: z.string().min(1, "Name is required"),
  platform: z.enum(["YOUTUBE"]),
  channel_id: z.string().min(1, "Channel ID is required"),
  url: z.string().url("Invalid URL format"),
});

type EditSourceProps = {
  item?: {
    id: string;
    title: string;
    platform: string;
    channel_id: string;
    url: string;
  };
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export const EditSource = ({ item, open, onOpenChange }: EditSourceProps) => {
  const utils = trpc.useUtils();
  const updateSource = trpc.sources.delete.useMutation({
    onSuccess: () => {
      utils.sources.getAll.invalidate();
      toast.success("Source updated successfully");
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const form = useForm<z.infer<typeof editSourceSchema>>({
    resolver: zodResolver(editSourceSchema),
    defaultValues: {
      platform: "YOUTUBE",
      title: "",
      channel_id: "",
      url: "",
    },
  });

  useEffect(() => {
    if (item) {
      form.reset({
        ...item,
        platform: item.platform as "YOUTUBE",
      });
    }
  }, [item, form]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <Form {...form}>
          <form
            className="flex flex-col h-full"
            onSubmit={form.handleSubmit(async (data) => {
              if (!item) return;
              await updateSource.mutateAsync({ id: item.id, ...data });
            })}
          >
            <SheetHeader>
              <SheetTitle>Edit Source</SheetTitle>
              <SheetDescription className="mt-1">
                Update your source information
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 space-y-4 py-4">
              <FormField
                control={form.control}
                name="platform"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Platform</FormLabel>
                    <FormControl>
                      <Select
                        value={field.value?.toLowerCase()}
                        onValueChange={(value) => {
                          field.onChange(value.toUpperCase());
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select platform" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem disabled value="youtube">
                            YouTube
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Channel Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="channel_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Channel ID</FormLabel>
                    <FormControl>
                      <Input {...field} disabled />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>URL</FormLabel>
                    <FormControl>
                      <Input {...field} disabled />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="border-t">
              <SheetFooter>
                <Button
                  type="submit"
                  className="mt-3"
                  isLoading={updateSource.isPending}
                >
                  <Save className="size-4" />
                  <span>Save changes</span>
                </Button>
              </SheetFooter>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};
