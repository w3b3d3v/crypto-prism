"use client";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui";
import { trpc } from "@/lib/trpc/client";

import { PromptCardsSection } from "@/modules/prompts/ui/prompt-cards-section";

const Page = () => {
  const { data } = trpc.prompts.getAll.useQuery();
  const promptData = data?.[0];

  return (
    <div className="pt-24 px-16">
      <h1 className="text-3xl font-semibold mb-5">Prompts</h1>

      <div className="flex justify-between items-center mb-3">
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger className="font-semibold text-sm" value="all">
              All
            </TabsTrigger>

            <TabsTrigger className="font-semibold text-sm" value="video">
              Video
            </TabsTrigger>

            <TabsTrigger className="font-semibold text-sm" value="channel">
              Channel
            </TabsTrigger>

            <TabsTrigger className="font-semibold text-sm" value="master">
              Master
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <PromptCardsSection promptData={promptData} filter="all" />
          </TabsContent>

          <TabsContent value="video">
            <PromptCardsSection promptData={promptData} filter="video" />
          </TabsContent>

          <TabsContent value="channel">
            <PromptCardsSection promptData={promptData} filter="channel" />
          </TabsContent>

          <TabsContent value="master">
            <PromptCardsSection promptData={promptData} filter="master" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Page;
