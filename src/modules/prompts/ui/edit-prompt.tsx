import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  DialogFooter,
  Tiptap,
} from "@/components/ui";

import { trpc } from "@/lib/trpc/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { useState } from "react";
import { Prompt } from "@/types/prompt";
import { PromptTextKeys } from "./prompt-cards-section";

const editPromptSchema = z.object({
  content: z.string().min(10, "Prompt must be at least 10 characters"),
});

interface EditPromptProps {
  prompt: Prompt;
  promptType: PromptTextKeys;
}

export const EditPrompt = ({ prompt, promptType }: EditPromptProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const utils = trpc.useUtils();

  const form = useForm<z.infer<typeof editPromptSchema>>({
    resolver: zodResolver(editPromptSchema),
    defaultValues: {
      content: prompt[promptType] as string,
    },
  });

  const updatePrompt = trpc.prompts.update.useMutation({
    onSuccess: async () => {
      await utils.prompts.getAll.invalidate();
      setIsOpen(false);
      toast.success("Prompt updated successfully");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" className="font-semibold">
          Edit
        </Button>
      </DialogTrigger>

      <DialogContent className="flex flex-col w-full h-screen max-w-none">
        <Form {...form}>
          <form
            className="flex flex-col flex-1"
            onSubmit={form.handleSubmit(async (data) => {
              console.log("prompt", data);
              await updatePrompt.mutateAsync({
                id: prompt.id,
                promptType: promptType,
                content: data.content,
              });
            })}
          >
            <DialogHeader>
              <DialogTitle>Edit Prompt</DialogTitle>
              <DialogDescription>
                Make changes to your prompt here.
              </DialogDescription>
            </DialogHeader>

            <div className="flex-1 py-4">
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Tiptap content={field.value} onChange={field.onChange} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter className="mt-auto">
              <Button
                type="submit"
                className="w-full"
                isLoading={updatePrompt.isPending}
              >
                Save changes
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
