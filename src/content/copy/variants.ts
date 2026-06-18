export type CopyVariant = {
  id: 2;
  name: string;
  angle: string;
  promise: string;
  navbar: {
    items: { label: string; href: string }[];
    login: string;
    signup: string;
  };
  hero: {
    tagline: string;
    subheadline: string;
    cta: string;
  };
  features: {
    heading: string;
    subheading: string;
    items: { title: string; description: string }[];
  };
  tools: {
    heading: string;
    subheading: string;
  };
  stats: {
    heading: string;
    subheading: string;
    items: { value: number; suffix?: string; description: string }[];
  };
  team: {
    heading: string;
  };
  testimonials: {
    heading: string;
  };
  pricing: {
    heading: string;
    subheading: string;
    free: { slug: string; price: number; features: string[]; buttonText: string };
    pro: { slug: string; price: number; features: string[]; buttonText: string };
  };
  footer: {
    heading: string;
    subheadline: string;
    cta: string;
  };
  copyright: string;
};

export const VARIANTS: CopyVariant[] = [
  {
    id: 2,
    name: "Speed Kills Tabs",
    angle: "Lead with speed. Compete with Superhuman on the keyboard dimension. The pitch is simple: you will be faster.",
    promise: "One keystroke per action. One window for everything. One way to get through email fast.",
    navbar: {
      items: [],
      login: "Log in",
      signup: "Start free",
    },
    hero: {
      tagline: "The fastest way to finish your inbox.",
      subheadline:
        "A keyboard-first mail and calendar client. Connect Gmail and Google Calendar, get through your day at the speed of your fingers.",
      cta: "Start free",
    },
    features: {
      heading: "Every action. One keystroke.",
      subheading:
        "No menus. No toolbars. No reaching for the mouse. Cosmos is built for people who count keystrokes.",
      items: [
        {
          title: "Muscle memory becomes productivity",
          description:
            "J and K to navigate. E to archive. R to reply. Cmd+K opens everything.",
        },
        {
          title: "Calendar without leaving the thread",
          description:
            "Read an email, see the meeting it mentions. Click to see every email about it.",
        },
        {
          title: "AI that knows your inbox",
          description:
            "Draft replies, find old threads, schedule meetings. It reads your mail and calendar.",
        },
      ],
    },
    tools: {
      heading: "Built on top of Gmail and Google Calendar",
      subheading: "Connect in one click. Cosmos handles the rest.",
    },
    stats: {
      heading: "Speed you can feel",
      subheading:
        "Cosmos is built for people who measure their day in minutes saved.",
      items: [
        { value: 2, suffix: "x", description: "Faster than Gmail" },
        { value: 50, suffix: "ms", description: "Average shortcut response" },
        { value: 0, description: "Mouse clicks needed" },
      ],
    },
    team: {
      heading: "Made by people who refuse to touch a trackpad",
    },
    testimonials: {
      heading: "The keyboard-first crowd",
    },
    pricing: {
      heading: "Free while you try it",
      subheading: "Pay when you realize you cannot go back.",
      free: {
        slug: "free",
        price: 0,
        features: [
          "1 Gmail account",
          "Full keyboard shortcut set",
          "Google Calendar built into the inbox",
          "Unlimited search",
        ],
        buttonText: "Start free",
      },
      pro: {
        slug: "pro",
        price: 12,
        features: [
          "Unlimited Gmail accounts",
          "Snooze, send later, follow-up reminders",
          "Read receipts and link tracking",
          "Priority support",
        ],
        buttonText: "Upgrade to Pro",
      },
    },
    footer: {
      heading: "Get through your inbox faster",
      subheadline: "Connect Gmail and feel the difference in five minutes.",
      cta: "Start free",
    },
    copyright: "Cosmos. All rights reserved.",
  },
];

export function getVariant(id: number | string): CopyVariant {
  return VARIANTS[0];
}
