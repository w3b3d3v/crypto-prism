import { Skeleton } from "@/components/ui/skeleton";
import { Video } from "@/types/video";
import { formatDateString } from "@/lib/utils";

type SelectVideoStepProps = {
  videos: Video[] | undefined;
  isLoading: boolean;
  error: Error | null;
  selectedVideoId: string | null;
  onSelectVideo: (videoId: string) => void;
};

export const SelectVideoStep = ({
  videos,
  isLoading,
  error,
  selectedVideoId,
  onSelectVideo,
}: SelectVideoStepProps) => {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-2 p-2">
        {Array.from({ length: 7 }).map((_, index) => (
          <Skeleton key={`skeleton-${index}`} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-sm text-destructive text-center p-4">
        Error loading videos: {error.message}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {videos && (
        <div className="flex flex-col gap-2 max-h-[calc(100vh-400px)] overflow-y-auto pr-2 p-2">
          {videos.map((video) => (
            <div
              key={video.id}
              className={`border rounded-lg p-3 cursor-pointer transition-all ${
                selectedVideoId === video.id
                  ? "ring-2 ring-orange-500 bg-muted"
                  : "hover:bg-accent"
              }`}
              onClick={() => onSelectVideo(video.id)}
            >
              <p className="text-xs text-muted-foreground">
                {video.channelTitle ?? "Unknown Channel"}
              </p>
              <p className="text-sm font-medium truncate">{video.title}</p>

              <p className="text-xs text-muted-foreground mt-1">
                {formatDateString(video.published_at)}
              </p>
            </div>
          ))}
        </div>
      )}

      {videos && !selectedVideoId && (
        <p className="text-sm text-red-500 font-bold text-center">
          Please select a video to proceed.
        </p>
      )}
    </div>
  );
};
