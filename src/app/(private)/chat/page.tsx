"use client";
import { useChat as useVercelChat } from "@ai-sdk/react";
import { Chat } from "@/components/ui/chat";
import { useSession } from "next-auth/react";
import { trpc } from "@/lib/trpc/client";
import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";

export function ChatDemo() {
  const [currentChatId, setCurrentChatId] = useState<string>("");
  const lastSavedMessageIndex = useRef(-1);

  const session = useSession();
  const user = session.data?.user;

  const createChat = trpc.chat.create.useMutation();
  const createMessage = trpc.chat.createMessage.useMutation();

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    stop,
    status,
    append,
  } = useVercelChat();

  const processedMessageIds = useRef(new Set<string>());

  useEffect(() => {
    const saveAIMessage = async () => {
      if (currentChatId && status !== "streaming" && messages.length > 0) {
        const lastMessage = messages[messages.length - 1];

        const messageId = `${lastMessage.role}-${
          messages.length - 1
        }-${lastMessage.content.substring(0, 20)}`;

        if (
          lastMessage.role === "assistant" &&
          !processedMessageIds.current.has(messageId)
        ) {
          processedMessageIds.current.add(messageId);

          try {
            await createMessage.mutateAsync({
              chatId: currentChatId,
              content: lastMessage.content,
              role: "assistant",
            });

            console.log("Mensagem da IA salva com sucesso:", messageId);
          } catch (error) {
            console.error("Erro ao salvar mensagem da IA:", error);
            processedMessageIds.current.delete(messageId);
          }
        }
      }
    };

    saveAIMessage();
  }, [messages, status, currentChatId, createMessage]);

  const handleChatSubmit = async (
    e?: { preventDefault?: () => void } | undefined,
    options?: { experimental_attachments?: FileList | undefined } | undefined
  ) => {
    if (e?.preventDefault) e.preventDefault();

    const userInput = input;

    handleSubmit(e, options);

    try {
      if (messages.length === 0) {
        const result = await createChat.mutateAsync({
          title: userInput.substring(0, 30),
        });

        setCurrentChatId(result.id);

        await createMessage.mutateAsync({
          chatId: result.id,
          content: userInput,
          role: "user",
        });

        lastSavedMessageIndex.current = 0;
      } else {
        await createMessage.mutateAsync({
          chatId: currentChatId,
          content: userInput,
          role: "user",
        });

        lastSavedMessageIndex.current = messages.length;
      }
    } catch (error) {
      console.error("Error saving chat/message:", error);
      toast.error("Error saving chat/message");
    }
  };

  return (
    <div className="flex h-screen w-full pt-20 px-40 py-6">
      <Chat
        messages={messages}
        handleSubmit={handleChatSubmit}
        input={input}
        handleInputChange={handleInputChange}
        isGenerating={status === "streaming"}
        stop={stop}
        append={append}
        userName={user?.name?.split(" ").pop() || "Weever"}
        suggestions={[
          "Generate a tasty vegan lasagna recipe for 3 people.",
          "Generate a list of 5 questions for a job interview for a software engineer.",
          "Who won the 2022 FIFA World Cup?",
        ]}
      />
    </div>
  );
}

export default ChatDemo;
