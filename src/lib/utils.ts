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

export const formatDateString = (
  dateString?: string | Date | null,
  format: string = "dd/MM/yyyy"
): string => {
  if (!dateString) {
    return "No date";
  }

  try {
    const date =
      typeof dateString === "string" ? new Date(dateString) : dateString;

    if (!(date instanceof Date) || isNaN(date.getTime())) {
      return "Invalid date";
    }

    return format
      .replace("dd", String(date.getDate()).padStart(2, "0"))
      .replace("MM", String(date.getMonth() + 1).padStart(2, "0"))
      .replace("yyyy", String(date.getFullYear()));
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Error date";
  }
};
