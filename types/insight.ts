export type Insight = {
  id: string;
  name?: string;
  type: "video" | "channel" | "channel_weekly" | "master_weekly";
  title: string;
  description?: string;
  summary?: string;
  content?: string;
  origin_id?: string;
  created_at:
    | {
        _seconds: number;
        _nanoseconds: number;
      }
    | string
    | Date;
};
