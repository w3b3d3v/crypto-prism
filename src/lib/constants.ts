import {
  Book,
  Terminal,
  BarChart,
  Settings,
  Lightbulb,
  MessageSquare,
} from "lucide-react";

export const NAVIGATION_ITEMS = [
  {
    label: "Sources",
    href: "/sources",
    icon: Book,
  },
  {
    label: "Prompts",
    href: "/prompts",
    icon: Terminal,
  },
  {
    label: "Insights",
    href: "/insights",
    icon: BarChart,
  },
  {
    label: "Chat",
    href: "/chat",
    icon: MessageSquare,
  },
] as const;

export const COMMAND_NAVIGATION_ITEMS = [
  {
    label: "Sources",
    href: "/sources",
    icon: Book,
  },
  {
    label: "Prompts",
    href: "/prompts",
    icon: Terminal,
  },
  {
    label: "Insights",
    href: "/insights",
    icon: Lightbulb,
  },
  {
    label: "Chat",
    href: "/chat",
    icon: MessageSquare,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
] as const;

export const DEFAULT_LIMIT = 5;

export type NavigationItems = (typeof NAVIGATION_ITEMS)[number];

export type CommandNavigationItems = (typeof COMMAND_NAVIGATION_ITEMS)[number];
