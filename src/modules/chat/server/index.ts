import { createTRPCRouter } from "@/lib/trpc/init";
import { createChatUseCase } from "./create-chat-use-case";
import { getUserChatsUseCase } from "./get-user-chats-use-case";
import { createMessageUseCase } from "./create-message-use-case";

export const chatRouter = createTRPCRouter({
  create: createChatUseCase,
  getUserChats: getUserChatsUseCase,
  createMessage: createMessageUseCase,
});
