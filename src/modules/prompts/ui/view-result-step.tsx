import { Video } from "@/types/video";
import { FileVideo, Loader } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

type ViewResultStepProps = {
  promptText: string;
  selectedVideoId: string | null;
  videos: Video[] | undefined;
  generatedSummary: string | null;
  isGeneratingSummary: boolean;
  generationError: string | null;
};

export const ViewResultStep = ({
  promptText,
  selectedVideoId,
  videos,
  generatedSummary,
  isGeneratingSummary,
  generationError,
}: ViewResultStepProps) => {
  const selectedVideo = videos?.find((v) => v.id === selectedVideoId);

  return (
    <div className="space-y-4 max-h-[calc(100vh-400px)] overflow-y-auto pr-2">
      <div className="flex items-center gap-2 mb-4">
        <p className="text-sm font-medium">Applied to:</p>
        <div className="flex items-center gap-2 bg-muted px-3 py-1 rounded-full text-sm">
          <FileVideo className="size-4" />
          {selectedVideo?.title ?? "No video selected"}
        </div>
      </div>

      <div className="border rounded-lg p-4 bg-muted/50 space-y-4">
        <div>
          <p className="text-sm font-medium mb-1">Prompt:</p>
          <div className="text-sm text-muted-foreground p-3 border rounded bg-background max-h-40 overflow-y-auto">
            <div dangerouslySetInnerHTML={{ __html: promptText }} />
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-1">Generated Summary:</p>
          <div className="bg-card border rounded-lg p-3 min-h-[100px] flex flex-col items-center justify-center space-y-2">
            {isGeneratingSummary && (
              <div className="flex flex-col items-start gap-2 w-full">
                <p className="text-sm flex items-center text-muted-foreground italic mb-2 w-full">
                  Generating summary
                  <Loader className="size-4 ml-2 animate-spin" />
                </p>

                {Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className="h-4 w-full" />
                ))}
              </div>
            )}

            {generationError && (
              <p className="text-sm text-destructive">{generationError}</p>
            )}

            {!isGeneratingSummary && !generationError && generatedSummary && (
              <p className="text-sm">{generatedSummary}</p>
            )}

            {!isGeneratingSummary && !generationError && !generatedSummary && (
              <p className="text-sm text-muted-foreground italic">
                Summary will appear here.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
