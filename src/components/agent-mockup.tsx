"use client";

import { motion } from "motion/react";
import { Mail, Calendar, Bot, Search, MessageSquare, Trash2, ArrowUp, Cpu } from "lucide-react";

const threads = [
  { title: "Draft reply to Sarah", time: "2m ago", active: true },
  { title: "Find invoice from Stripe", time: "1h ago", active: false },
  { title: "Schedule meeting tomorrow", time: "3h ago", active: false },
];

const quickActions = [
  { icon: "📧", label: "What unread emails do I have?" },
  { icon: "✍️", label: "Draft a reply to the most recent email" },
  { icon: "📅", label: "Schedule a 30-minute meeting tomorrow at 2pm" },
  { icon: "🔍", label: "Find the email about the launch from last week" },
];

export default function AgentMockup({ onTabChange }: { onTabChange: (tab: "mail" | "calendar" | "agent") => void }) {
  return (
    <div className="w-full max-w-5xl xl:max-w-6xl 4xl:max-w-7xl rounded-none overflow-hidden border border-border/30 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col w-full"
      >
        {/* Top Navigation */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-border/30 h-12">
          <div className="flex items-center gap-1">
            <button
              onClick={() => onTabChange("mail")}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-muted/50 cursor-pointer rounded-none"
            >
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground uppercase tracking-widest">Mail</span>
            </button>
            <button
              onClick={() => onTabChange("calendar")}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-muted/50 cursor-pointer rounded-none"
            >
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground uppercase tracking-widest">Calendar</span>
            </button>
            <button
              onClick={() => onTabChange("agent")}
              className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-none"
            >
              <Bot className="w-4 h-4" />
              <span className="text-sm font-medium uppercase tracking-widest">Agent</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-none">
              <Search className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Search mail, events, people, or ask AI...</span>
              <kbd className="text-[10px] text-muted-foreground bg-background px-1.5 py-0.5 rounded-none border border-border/50">⌘K</kbd>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-1">
          {/* Sidebar */}
          <div className="hidden md:flex flex-col w-64 border-r border-border/30">
            {/* New chat button */}
            <div className="p-2 border-b border-border/30">
              <button className="w-full flex items-center gap-2 px-3 py-2 border border-border/30 hover:bg-muted/50 rounded-none text-sm">
                <span className="size-4">✏️</span>
                <span>New chat</span>
              </button>
            </div>

            {/* Thread list */}
            <div className="flex-1 overflow-hidden">
              <div className="px-3 py-2">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">Threads</span>
              </div>
              <div className="flex flex-col gap-1 px-2">
                {threads.map((thread, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2.5 rounded-none border px-3 py-2.5 cursor-pointer ${
                      thread.active
                        ? "border-primary/40 bg-accent"
                        : "border-border/40 bg-card/30 hover:border-border/70 hover:bg-accent/40"
                    }`}
                  >
                    <MessageSquare className="text-muted-foreground mt-0.5 size-3.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium leading-snug">{thread.title}</p>
                      <p className="text-muted-foreground mt-0.5 text-[10px]">{thread.time}</p>
                    </div>
                    <button className="size-5 shrink-0 opacity-0 hover:opacity-100 text-muted-foreground">
                      <Trash2 className="size-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer - Model picker */}
            <div className="border-t border-border/30 p-2">
              <div className="flex items-center gap-2 px-3 py-2 border border-border/30 rounded-none text-xs">
                <Cpu className="size-4 text-muted-foreground" />
                <span>StepFun 3.7 Flash</span>
              </div>
            </div>
          </div>

          {/* Chat area */}
          <div className="flex-1 flex flex-col">
            {/* Chat header */}
            <div className="flex items-center h-9 border-b border-border/30 px-3">
              <span className="text-sm font-medium">New Conversation</span>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-hidden p-6">
              {/* Empty state */}
              <div className="flex flex-col items-center justify-center h-full">
                <h3 className="text-2xl font-semibold mb-3">How can I help you?</h3>
                <p className="text-muted-foreground text-sm mb-8">Ask anything about your emails and calendar</p>
                
                <div className="grid grid-cols-2 gap-2.5 w-full max-w-lg">
                  {quickActions.map((action, i) => (
                    <button
                      key={i}
                      className="flex items-start gap-2 p-3 border border-border/50 bg-card/30 hover:bg-card/60 rounded-none text-left text-sm"
                    >
                      <span className="text-[13px]">{action.icon}</span>
                      <span className="text-[13px]">{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Composer */}
            <div className="shrink-0 mx-auto w-full max-w-3xl bg-background px-2 pt-2 pb-4">
              <div className="bg-card/70 border border-border/30 focus-within:ring-1 focus-within:ring-ring/30 relative">
                <textarea
                  placeholder="Message..."
                  className="min-h-[40px] max-h-[160px] w-full resize-none bg-transparent px-4 py-3 text-sm outline-none"
                  rows={1}
                />
                <div className="absolute right-1.5 bottom-1.5">
                  <button className="size-7 bg-primary text-primary-foreground flex items-center justify-center">
                    <ArrowUp className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
