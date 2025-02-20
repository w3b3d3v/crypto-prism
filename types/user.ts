export type User = {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  image: string;
  emailVerified: boolean;
};
