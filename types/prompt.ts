export type Prompt = {
  id: string;
  active: boolean;
  video_summary_prompt: string;
  channel_weekly_summary_prompt: string;
  master_weekly_summary_prompt: string;
  updated_at: {
    _seconds: number;
    _nanoseconds: number;
  };
  created_at: {
    _seconds: number;
    _nanoseconds: number;
  };
};
