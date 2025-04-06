import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Button,
  DialogFooter,
  Stepper,
} from "@/components/ui";
import { trpc } from "@/lib/trpc/client";
import { toast } from "sonner";
import { useState, useMemo } from "react";
import { Prompt } from "@/types/prompt";
import { PromptTextKeys } from "./prompt-cards-section";
import {
  ChevronLeft,
  ChevronRight,
  Edit,
  FileVideo,
  FileText,
} from "lucide-react";

import { EditPromptStep } from "./edit-prompt-step";
import { SelectVideoStep } from "./select-video-step";
import { ViewResultStep } from "./view-result-step";

type PromptSimulatorProps = {
  prompt: Prompt;
  promptType: PromptTextKeys;
};

export const PromptSimulator = ({
  prompt,
  promptType,
}: PromptSimulatorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [promptText, setPromptText] = useState<string>(
    prompt[promptType] as string
  );
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [generatedSummary, setGeneratedSummary] = useState<string | null>(null);

  const utils = trpc.useUtils();

  const videosData = trpc.prompts.getAllVideos.useQuery(undefined, {
    enabled: isOpen && currentStep === 1,
    staleTime: 5 * 60 * 1000,
  });

  const updatePrompt = trpc.prompts.update.useMutation({
    onSuccess: async () => {
      await utils.prompts.getAll.invalidate();
    },
    onError: (error) => {
      toast.error(`Failed to update prompt: ${error.message}`);
    },
  });

  const generateSummaryMutation = trpc.prompts.generateSummary.useMutation({
    onSuccess: (data) => {
      setGeneratedSummary(data.summary);
    },
    onError: (error) => {
      toast.error(`Failed to generate summary: ${error.message}`);
    },
  });

  const steps = useMemo(
    () => [
      {
        title: "Edit Prompt",
        description: "Modify the prompt text",
        icon: <Edit className="size-4" />,
      },
      {
        title: "Select Video",
        description: "Choose a video to apply the prompt",
        icon: <FileVideo className="size-4" />,
      },
      {
        title: "View Result",
        description: "See the generated summary",
        icon: <FileText className="size-4" />,
      },
    ],
    []
  );

  const generateSummary = (videoId: string, text: string) => {
    resetGenerationState();
    generateSummaryMutation.mutate({
      videoId: videoId,
      prompt: text,
    });
  };

  const resetGenerationState = () => {
    setGeneratedSummary(null);
    generateSummaryMutation.reset();
  };

  const resetFullState = () => {
    setCurrentStep(0);
    setPromptText(prompt[promptType] as string);
    setSelectedVideoId(null);
    resetGenerationState();
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      resetFullState();
    }
    setIsOpen(open);
  };

  const handleNext = async () => {
    if (currentStep === 0) {
      if (promptText.length < 10) {
        toast.error("Prompt must be at least 10 characters");
        return;
      }
      setCurrentStep(currentStep + 1);
    } else if (currentStep === 1) {
      if (!selectedVideoId) {
        toast.warning("Please select a video first.");
        return;
      }

      generateSummary(selectedVideoId, promptText);
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      if (currentStep === 2) {
        resetGenerationState();
      }
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = async () => {
    if (promptText !== (prompt[promptType] as string)) {
      try {
        await updatePrompt.mutateAsync({
          id: prompt.id,
          promptType: promptType,
          content: promptText,
        });
        toast.success("Prompt saved successfully!");
      } catch {
        return;
      }
    }
    setIsOpen(false);
  };

  const renderStepContent = () => {
    const stepComponents: { [key: number]: () => JSX.Element | null } = {
      0: () => <EditPromptStep content={promptText} onChange={setPromptText} />,
      1: () => {
        const videos = videosData.data;
        return (
          <SelectVideoStep
            videos={videos}
            isLoading={videosData.isLoading}
            error={videosData.error as Error | null}
            selectedVideoId={selectedVideoId}
            onSelectVideo={setSelectedVideoId}
          />
        );
      },
      2: () => {
        const resultVideos = videosData.data;
        return (
          <ViewResultStep
            promptText={promptText}
            selectedVideoId={selectedVideoId}
            videos={resultVideos}
            generatedSummary={generatedSummary}
            isGeneratingSummary={generateSummaryMutation.isPending}
            generationError={generateSummaryMutation.error?.message || null}
          />
        );
      },
    };

    const Component = stepComponents[currentStep];
    return Component ? Component() : null;
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="secondary" className="font-semibold">
          Simulate
        </Button>
      </DialogTrigger>

      <DialogContent className="flex flex-col min-w-full min-h-full max-w-none sm:rounded-none sm:max-w-3xl sm:max-h-[90vh] sm:h-auto">
        <DialogHeader>
          <DialogTitle>Edit Prompt & Test</DialogTitle>

          <DialogDescription>
            Follow the steps to modify your prompt and test it on a video.
          </DialogDescription>
        </DialogHeader>

        <Stepper
          steps={steps}
          currentStep={currentStep}
          className="px-6 pt-4"
        />

        <div className="flex-1 px-6 py-4 min-h-0 overflow-y-auto">
          {renderStepContent()}
        </div>

        <DialogFooter className="mt-auto px-6 pb-6 pt-4 border-t">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={
              currentStep === 0 ||
              generateSummaryMutation.isPending ||
              updatePrompt.isPending
            }
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          {currentStep < steps.length - 1 ? (
            <Button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && !selectedVideoId) ||
                (currentStep !== 1 && generateSummaryMutation.isPending) ||
                generateSummaryMutation.isPending
              }
              isLoading={generateSummaryMutation.isPending}
            >
              Next
              <ChevronRight className="ml-2 size-4" />
            </Button>
          ) : (
            <Button
              onClick={handleFinish}
              disabled={
                updatePrompt.isPending || generateSummaryMutation.isPending
              }
              isLoading={updatePrompt.isPending}
            >
              Save prompt
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
