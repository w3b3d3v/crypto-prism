import { streamText } from "ai";
import { createOllama } from "ollama-ai-provider";

const ollama = createOllama();

const model = ollama("llama3.2:latest");

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: model,
    system: "You are a helpful assistant.",
    messages,
  });

  return result.toDataStreamResponse();
}
