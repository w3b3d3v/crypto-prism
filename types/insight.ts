export type Insight = {
  id: string;
  type: "video" | "channel_weekly" | "consolidated_weekly";
  title: string;
  content: string;
  created_at: {
    _seconds: number;
    _nanoseconds: number;
  };
};
