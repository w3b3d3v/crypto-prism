import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

import { BASE_SYSTEM_PROMPT, NO_CONTEXT_PROMPT } from "@/lib/constants";
import {
  findSimilarInsights,
  formatInsightsAsContext,
} from "@/lib/AI/rag-service";

export const maxDuration = 30;

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

/**
 * Retrieves context based on the latest user message
 */
async function getContextFromInsights(
  lastUserMessage: ChatMessage | undefined
) {
  if (!lastUserMessage) {
    return { foundInsights: false, insightsContext: "" };
  }

  try {
    // Search for up to 3 relevant insights
    const similarInsights = await findSimilarInsights(
      lastUserMessage.content,
      3
    );

    // If we found relevant insights, add them to the context
    if (similarInsights.length > 0) {
      const insightsContext = formatInsightsAsContext(similarInsights);
      return { foundInsights: true, insightsContext };
    } else {
      return { foundInsights: false, insightsContext: "" };
    }
  } catch (error) {
    console.error(
      "Error searching for insights:",
      error instanceof Error ? error.message : String(error)
    );
    return { foundInsights: false, insightsContext: "" };
  }
}

export async function POST(req: Request) {
  try {
    console.log("Chat request received");
    const { messages } = await req.json();

    // Retrieve the last user message to perform contextual search
    const lastUserMessage = messages
      .slice()
      .reverse()
      .find((msg: ChatMessage) => msg.role === "user");

    // Base system with strong instructions
    let systemPrompt = BASE_SYSTEM_PROMPT;

    // Get context from insights if we have a user message
    const { foundInsights, insightsContext } = await getContextFromInsights(
      lastUserMessage
    );

    // Add insights to the system prompt if found
    if (foundInsights) {
      systemPrompt = `${systemPrompt}\n\n${insightsContext}`;
    } else {
      // Add fallback information so the model knows we don't have context
      systemPrompt += NO_CONTEXT_PROMPT;
    }

    const result = streamText({
      model: openai("gpt-4o-mini"),
      system: systemPrompt,
      messages,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error(
      "Error in chat route:",
      error instanceof Error ? error.message : String(error)
    );

    // Return formatted error
    return new Response(
      JSON.stringify({
        error: "Error processing chat request",
        details: error instanceof Error ? error.message : String(error),
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
}
