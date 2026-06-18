"use client";

import { motion } from "motion/react";
import { Mail, Calendar, Bot, Search } from "lucide-react";

const events = [
  { time: "9:00 AM", duration: 60, title: "Team standup", color: "bg-blue-500" },
  { time: "10:30 AM", duration: 30, title: "Client demo", color: "bg-green-500" },
  { time: "12:00 PM", duration: 60, title: "Lunch", color: "bg-yellow-500" },
  { time: "2:00 PM", duration: 45, title: "Code review", color: "bg-purple-500" },
];

const miniCalendarDays = [
  [0, 0, 0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9, 10, 11],
  [12, 13, 14, 15, 16, 17, 18],
  [19, 20, 21, 22, 23, 24, 25],
  [26, 27, 28, 29, 30, 0, 0],
];

const hours = ["9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM"];

export default function CalendarMockup({ onTabChange }: { onTabChange: (tab: "mail" | "calendar" | "agent") => void }) {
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
              className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-none"
            >
              <Calendar className="w-4 h-4" />
              <span className="text-sm font-medium uppercase tracking-widest">Calendar</span>
            </button>
            <button
              onClick={() => onTabChange("agent")}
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
        </div>

        {/* Main content */}
        <div className="flex flex-1">
          {/* Sidebar */}
          <div className="hidden md:flex flex-col w-56 border-r border-border/30 p-4">
            {/* Mini Calendar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">June 2026</span>
              </div>
              <div className="grid grid-cols-7 gap-0 text-center">
                {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                  <div key={`day-${i}`} className="text-[10px] text-muted-foreground py-1">{day}</div>
                ))}
                {miniCalendarDays.flat().map((day, i) => (
                  <div
                    key={i}
                    className={`size-7 text-[11px] flex items-center justify-center ${
                      day === 0 ? "text-muted-foreground/40" :
                      day === 17 ? "bg-primary text-primary-foreground font-bold" :
                      "text-foreground hover:bg-muted cursor-pointer"
                    }`}
                  >
                    {day || ""}
                  </div>
                ))}
              </div>
            </div>

            {/* My Calendars */}
            <div className="mt-4 pt-4 border-t border-border/30">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">My Calendars</p>
              {["Work", "Personal", "Meetings"].map((cal) => (
                <label key={cal} className="flex items-center gap-2 px-2 py-1.5 text-xs hover:bg-muted cursor-pointer rounded-none">
                  <input type="checkbox" defaultChecked className="accent-primary size-3 rounded-none" />
                  <span className="truncate">{cal}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <div className="flex items-center border-b border-border/30">
              <div className="w-14 shrink-0 border-r border-border/30" />
              {["MON 15", "TUE 16", "WED 17", "THU 18", "FRI 19", "SAT 20", "SUN 21"].map((day, i) => (
                <div key={`header-${i}`} className={`flex-1 border-r border-border/30 last:border-r-0 h-10 text-center ${i === 2 ? "bg-primary/5" : ""}`}>
                  <div className="text-[10px] text-muted-foreground uppercase">{day.split(" ")[0]}</div>
                  <div className={`mx-auto flex size-6 items-center justify-center text-xs font-medium ${i === 2 ? "bg-primary text-primary-foreground rounded-full" : ""}`}>
                    {day.split(" ")[1]}
                  </div>
                </div>
              ))}
            </div>

            {/* Grid */}
            <div className="flex flex-1 overflow-hidden">
              {/* Time labels */}
              <div className="w-14 shrink-0">
                {hours.map((hour) => (
                  <div key={hour} className="text-[10px] text-muted-foreground relative" style={{ height: 64 }}>
                    <span className="absolute -top-2.5 right-2">{hour}</span>
                  </div>
                ))}
              </div>

              {/* Hour grid */}
              <div className="flex-1 relative">
                {/* Grid lines */}
                <div className="absolute inset-0">
                  {hours.map((_, i) => (
                    <div key={i} className="border-b border-border/30" style={{ height: 64 }} />
                  ))}
                </div>

                {/* Now line */}
                <div className="absolute left-0 right-0 z-10" style={{ top: 128 }}>
                  <div className="bg-primary flex items-center">
                    <div className="bg-primary size-2 rounded-full -ml-1" />
                    <div className="bg-primary h-px flex-1" />
                  </div>
                </div>

                {/* Events */}
                <div className="absolute inset-0">
                  {events.map((event, i) => (
                    <div
                      key={i}
                      className={`absolute left-1 right-1 rounded-none px-1.5 py-0.5 text-[11px] leading-tight ${event.color} text-white`}
                      style={{
                        top: (9 + i * 1.5) * 64,
                        height: Math.max((event.duration / 60) * 64, 20),
                      }}
                    >
                      <div className="font-medium truncate">{event.title}</div>
                      <div className="truncate text-[10px] opacity-70">{event.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
