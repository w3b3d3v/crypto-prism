import { db } from "@/lib/firebase";
import { protectedProcedure } from "@/lib/trpc/init";
import { Video } from "@/types/video";

type VideoWithChannelTitle = Video & {
  channel_id: string;
  channelTitle: string | null;
  published_at: string;
};

export const getAllVideosUseCase = protectedProcedure.query(async () => {
  const channelsSnapshot = await db.collection("channels").get();
  const channelTitlesMap = new Map<string, string | null>();
  channelsSnapshot.docs.forEach((doc) => {
    const channelData = doc.data();

    const youtubeChannelId = channelData?.channel_id as string | undefined;
    const channelTitle = channelData?.title ?? null;
    if (youtubeChannelId) {
      channelTitlesMap.set(youtubeChannelId, channelTitle);
    }
  });

  const videosSnapshot = await db
    .collection("videos")
    .orderBy("published_at", "desc")
    .limit(50)
    .get();

  const videos = videosSnapshot.docs
    .filter((doc) => doc.data().has_transcript === true)
    .slice(0, 10)
    .map((doc) => {
      const videoData = doc.data();
      const videoChannelId = videoData.channel_id as string;
      const channelTitle = channelTitlesMap.get(videoChannelId) ?? null;

      return {
        id: doc.id,
        ...videoData,
        channel_id: videoChannelId,
        channelTitle: channelTitle,
        published_at: videoData.published_at as string,
      } as VideoWithChannelTitle;
    });

  return videos;
});
