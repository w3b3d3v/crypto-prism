import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getInitials(name: string) {
  return (
    name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase() || "U"
  );
}

export const formatDate = (seconds: number, nanoseconds: number) => {
  const date = new Date(seconds * 1000 + nanoseconds / 1000000);
  return date.toLocaleDateString("pt-BR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const getBadgeVariant = (status?: string) => {
  const statusValue = status?.toLowerCase() || "pending";
  return statusValue as "active" | "inactive" | "pending";
};

export const formatStatusLabel = (status?: string) => {
  return (status || "Inactive").toUpperCase();
};
