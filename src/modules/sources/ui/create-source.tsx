import { PlusCircle, Save } from "lucide-react";
import { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useSearchParams, useRouter } from "next/navigation";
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
  SheetTrigger,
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

const createSourceSchema = z.object({
  title: z.string().min(1, "Name is required"),
  platform: z.enum(["YOUTUBE"]),
  url: z.string().url("Invalid URL format"),
});

export const CreateSource = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isAddSource = searchParams.get("add");
  const [open, setOpen] = useState(isAddSource === "true");

  const utils = trpc.useUtils();

  const createSource = trpc.sources.create.useMutation({
    onSuccess: () => {
      utils.sources.getAll.invalidate();
      toast.success("Source created successfully");
      form.reset();
      setOpen(false);
      router.replace("/sources");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const form = useForm<z.infer<typeof createSourceSchema>>({
    resolver: zodResolver(createSourceSchema),
    defaultValues: {
      platform: "YOUTUBE",
      title: "",
      url: "",
    },
  });

  useEffect(() => {
    if (isAddSource === "true") {
      setOpen(true);
    }
  }, [isAddSource]);

  useEffect(() => {
    if (!open && isAddSource === "true") {
      router.replace("/sources");
    }
  }, [open, isAddSource, router]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button size="sm" className="gap-1">
          <PlusCircle className="h-3.5 w-3.5" />
          <p className="sm:whitespace-nowrap font-semibold">Add Source</p>
        </Button>
      </SheetTrigger>

      <SheetContent>
        <Form {...form}>
          <form
            className="flex flex-col h-full"
            onSubmit={form.handleSubmit(async (data) => {
              await createSource.mutateAsync(data);
            })}
          >
            <SheetHeader>
              <SheetTitle>Add New Source</SheetTitle>
              <SheetDescription className="mt-1">
                Configure your new source here.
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
                        onValueChange={(value) => {
                          field.onChange(value.toUpperCase());
                        }}
                        defaultValue={field.value.toLowerCase()}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a platform" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="youtube">YouTube</SelectItem>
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
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Channel name" />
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
                      <Input {...field} placeholder="https://example.com" />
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
                  isLoading={createSource.isPending}
                >
                  <Save className="size-4" />
                  <span>Save source</span>
                </Button>
              </SheetFooter>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};
