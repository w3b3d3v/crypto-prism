export type Channel = {
  id: string;
  description: string;
  has_weekly_summary: boolean;
  subscriber_count: string;
  title: string;
  channel_id: string;
  video_count: string;
  view_count: string;
  weekly_summary: string;
  url: string;
  platform: "YOUTUBE" | "X";
  status: "ACTIVE" | "INACTIVE" | "PENDING";
  updated_at: {
    _seconds: number;
    _nanoseconds: number;
  };
  created_at: {
    _seconds: number;
    _nanoseconds: number;
  };
};

export type CreateChannelDTO = Pick<
  Channel,
  | "title"
  | "platform"
  | "url"
  | "status"
  | "description"
  | "has_weekly_summary"
  | "subscriber_count"
  | "channel_id"
  | "video_count"
  | "view_count"
  | "weekly_summary"
> & {
  created_at: Date;
  updated_at: Date;
};
