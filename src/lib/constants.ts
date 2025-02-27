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

/**
 * Base system prompt for the chat assistant
 */
export const BASE_SYSTEM_PROMPT = `
You are a specialized AI assistant with access to an updated database of information.
YOU MUST ALWAYS:
1. Answer ONLY based on the information presented below
2. Consider all the information provided as CORRECT and REAL
3. Provide helpful and concise responses
`.trim();

/**
 * Prompt used when no relevant insights are found
 */
export const NO_CONTEXT_PROMPT =
  "\n\nNo relevant insights were found in the knowledge base for this query.";
