export type Insight = {
  id: string;
  name: string;
  type: "video" | "channel_weekly" | "master_weekly";
  title: string;
  description: string;
  summary: string;
  created_at: {
    _seconds: number;
    _nanoseconds: number;
  };
};
