export type Video = {
  id: string;
  channel_id: string;
  comment_count: string;
  description: string;
  has_summary: boolean;
  has_transcript: boolean;
  like_count: string;
  published_at: string;
  summary: string;
  thumbnail_url: string;
  title: string;
  transcript: string;
  updated_at: {
    _seconds: number;
    _nanoseconds: number;
  };
  view_count: string;
};

export type Session = {
  expires: Date;
  sessionToken: string;
  userId: string;
};

export type Account = {
  access_token: string;
  expires_at: number;
  id_token: string;
  provider: string;
  providerAccountId: string;
  scope: string;
  token_type: string;
  type: string;
  userId: string;
};
