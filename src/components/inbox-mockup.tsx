"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Star, Search, Calendar, Bot, Send, Archive, FileText, AlertCircle, Users, MessageSquare, Bell, Tag } from "lucide-react";
import CalendarMockup from "./calendar-mockup";
import AgentMockup from "./agent-mockup";

const emails = [
  {
    from: "Sarah Chen",
    email: "sarah@company.com",
    subject: "Q4 Planning",
    preview: "Let's align on priorities for next quarter. I've drafted a preliminary roadmap...",
    time: "Jun 17",
    unread: true,
  },
  {
    from: "Dev Team",
    email: "dev@company.com",
    subject: "PR #142 merged",
    preview: "Your changes are now in main. All tests passing. Ready for deployment...",
    time: "Jun 17",
    unread: false,
  },
  {
    from: "Alex Rivera",
    email: "alex@company.com",
    subject: "Coffee next week?",
    preview: "Hey, are you free Tuesday or Wednesday? Would love to catch up...",
    time: "Jun 17",
    unread: true,
  },
  {
    from: "Product Team",
    email: "product@company.com",
    subject: "Sprint retrospective",
    preview: "Great work this sprint! Let's review what we accomplished and what we can improve...",
    time: "Jun 16",
    unread: false,
  },
  {
    from: "Stripe",
    email: "receipts@stripe.com",
    subject: "Your receipt from Cosmos",
    preview: "Thanks for your payment. Your subscription has been renewed...",
    time: "Jun 16",
    unread: false,
  },
];

const folders = [
  { name: "Inbox", count: 12, icon: Mail, active: true },
  { name: "Starred", count: 3, icon: Star },
  { name: "Sent", count: 0, icon: Send },
  { name: "Drafts", count: 2, icon: FileText },
  { name: "Archive", count: 0, icon: Archive },
  { name: "Spam", count: 0, icon: AlertCircle },
];

const labels = [
  { name: "Important", icon: Tag },
  { name: "Unread", icon: Mail },
];

const categories = [
  { name: "Personal", icon: Users },
  { name: "Social", icon: MessageSquare },
  { name: "Updates", icon: Bell },
];

type Tab = "mail" | "calendar" | "agent";

export default function InboxMockup() {
  const [activeTab, setActiveTab] = useState<Tab>("mail");

  if (activeTab === "calendar") {
    return <CalendarMockup onTabChange={setActiveTab} />;
  }

  if (activeTab === "agent") {
    return <AgentMockup onTabChange={setActiveTab} />;
  }

  return (
    <div className="w-full max-w-5xl xl:max-w-6xl 4xl:max-w-7xl rounded-none overflow-hidden border border-border/30 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col w-full"
      >
        {/* Top Navigation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex items-center justify-between px-4 py-2 border-b border-border/30 h-12"
        >
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab("mail")}
              className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-none"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium uppercase tracking-widest">Mail</span>
            </button>
            <button
              onClick={() => setActiveTab("calendar")}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-muted/50 cursor-pointer rounded-none"
            >
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground uppercase tracking-widest">Calendar</span>
            </button>
            <button
              onClick={() => setActiveTab("agent")}
              className="flex items-center gap-2 px-3 py-1.5 hover:bg-muted/50 cursor-pointer rounded-none"
            >
              <Bot className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground uppercase tracking-widest">Agent</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-muted/50 rounded-none">
              <Search className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Search mail, events, people, or ask AI...</span>
              <kbd className="text-[10px] text-muted-foreground bg-background px-1.5 py-0.5 rounded-none border border-border/50">⌘K</kbd>
            </div>
          </div>
        </motion.div>

        {/* Main content */}
        <div className="flex flex-1">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="hidden md:flex flex-col w-56 border-r border-border/30 p-4"
          >
            <button className="w-full mb-4 px-4 py-2 bg-primary text-primary-foreground rounded-none text-sm font-medium uppercase tracking-widest">
              Compose
            </button>
            
            <div className="flex flex-col gap-0.5">
              {folders.map((folder) => (
                <div
                  key={folder.name}
                  className={`flex items-center justify-between px-3 py-2 rounded-none cursor-pointer ${
                    folder.active ? 'bg-muted text-foreground' : 'hover:bg-muted/50 text-muted-foreground'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <folder.icon className="w-4 h-4" />
                    <span className="text-sm">{folder.name}</span>
                  </div>
                  {folder.count > 0 && (
                    <span className="text-xs">{folder.count}</span>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-border/30">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2 px-3">Labels</p>
              {labels.map((label) => (
                <div
                  key={label.name}
                  className="flex items-center gap-2 px-3 py-2 rounded-none hover:bg-muted/50 cursor-pointer text-muted-foreground"
                >
                  <label.icon className="w-4 h-4" />
                  <span className="text-sm">{label.name}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-border/30">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2 px-3">Categories</p>
              {categories.map((cat) => (
                <div
                  key={cat.name}
                  className="flex items-center gap-2 px-3 py-2 rounded-none hover:bg-muted/50 cursor-pointer text-muted-foreground"
                >
                  <cat.icon className="w-4 h-4" />
                  <span className="text-sm">{cat.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Email list */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="flex items-center justify-between p-4 border-b border-border/30"
            >
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold">Inbox</h2>
              </div>
            </motion.div>

            {/* Email list */}
            <div className="flex-1 overflow-hidden">
              {emails.map((email, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.3 }}
                  className={`flex items-start gap-3 p-4 border-b border-border/30 hover:bg-muted/30 cursor-pointer ${
                    email.unread ? 'bg-muted/20' : ''
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className={`text-sm ${email.unread ? 'font-semibold' : 'font-medium'}`}>
                        {email.from} &lt;{email.email}&gt;
                      </p>
                      <p className="text-xs text-muted-foreground">{email.time}</p>
                    </div>
                    <p className={`text-sm ${email.unread ? 'font-medium' : 'text-muted-foreground'}`}>
                      {email.subject}
                    </p>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {email.preview}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
