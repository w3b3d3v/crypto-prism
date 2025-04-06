"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { formatDate } from "@/lib/utils";
import { Prompt } from "@/types/prompt";
import { MarkdownViewer } from "@/components/ui/markdown-viewer";
import { PromptCardsSkeleton } from "./prompt-cards-skeleton";
import { EditPrompt } from "./edit-prompt";
import { PromptSimulator } from "./prompt-simulator";
export type TabFilter = "all" | "video" | "channel" | "master";

export type PromptTextKeys =
  | "video_summary_prompt"
  | "channel_weekly_summary_prompt"
  | "master_weekly_summary_prompt";

const FILTER_PROMPT_TYPES: Record<TabFilter, PromptTextKeys[]> = {
  all: [
    "video_summary_prompt",
    "channel_weekly_summary_prompt",
    "master_weekly_summary_prompt",
  ],
  video: ["video_summary_prompt"],
  channel: ["channel_weekly_summary_prompt"],
  master: ["master_weekly_summary_prompt"],
};

const PROMPT_DESCRIPTIONS: Record<PromptTextKeys, string> = {
  video_summary_prompt:
    "Used to generate video summaries for a YouTube channel",
  channel_weekly_summary_prompt:
    "Used to generate weekly summaries of key news and insights for a channel",
  master_weekly_summary_prompt:
    "Used to generate weekly summaries of key news and insights across all channels",
};

type PromptCardsSectionProps = {
  promptData?: Prompt;
  filter?: TabFilter;
};

export const PromptCardsSection = ({
  promptData,
  filter = "all",
}: PromptCardsSectionProps) => {
  if (!promptData) return <PromptCardsSkeleton />;

  const promptTypes = FILTER_PROMPT_TYPES[filter];

  return (
    <div className="flex flex-col gap-5 w-full pb-8">
      {promptTypes.map((promptType) => (
        <Card
          key={`${promptData.id}-${promptType}`}
          className="w-full shadow-lg"
        >
          <CardHeader>
            <CardTitle className="text-sm font-bold">
              {promptType
                .replace(/_/g, " ")
                .replace(/\b\w/g, (l) => l.toUpperCase())}
            </CardTitle>

            <CardDescription>
              <div className="flex w-full pr-8 justify-between">
                <span>{PROMPT_DESCRIPTIONS[promptType]}</span>
                <span>
                  Updated at:{" "}
                  {formatDate(
                    promptData.updated_at._seconds,
                    promptData.updated_at._nanoseconds
                  )}
                </span>
              </div>
            </CardDescription>
          </CardHeader>

          <CardContent>
            <MarkdownViewer content={promptData[promptType]} />
          </CardContent>

          <CardFooter className="border-t px-6 py-4 flex gap-2">
            <EditPrompt prompt={promptData} promptType={promptType} />

            {promptType === "video_summary_prompt" && (
              <PromptSimulator prompt={promptData} promptType={promptType} />
            )}
          </CardFooter>
        </Card>
      ))}
    </div>
  );
};
