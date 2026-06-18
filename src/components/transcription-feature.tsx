"use client";
import { motion } from "motion/react";
import Image from "next/image";
import { AnimatedList } from "@/components/animated-list";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const calendarEvents = [
  {
    time: "9:00",
    text: "Team standup - sync on Q4 priorities",
    color: "bg-blue-500",
  },
  {
    time: "10:30",
    text: "Client demo - show new features",
    color: "bg-green-500",
  },
  {
    time: "12:00",
    text: "Lunch with Alex - catch up",
    color: "bg-yellow-500",
  },
  {
    time: "14:00",
    text: "Code review - PR #142",
    color: "bg-purple-500",
  },
];

function CalendarItem({ time, text, color }: { time: string; text: string; color: string }) {
  return (
    <div className="flex items-start gap-3 relative">
      <span className="text-muted-foreground font-mono text-xs shrink-0 pt-1 w-12 text-right">
        {time}
      </span>
      <div
        aria-hidden="true"
        className="absolute top-6 left-[3.5rem] h-[90%] w-px"
        style={{
          backgroundColor: "color-mix(in oklab, var(--foreground) 14%, transparent)",
        }}
      />
      <div className="flex-1 pl-2 pb-4 last:pb-0">
        <div className={`p-3 rounded-none border border-border/30 ${color}/10`}>
          <p className="text-foreground text-sm">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function TranscriptionFeature() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative flex flex-col items-center justify-center w-full mx-auto p-6 pb-12 md:px-4 lg:px-20 xl:px-16 md:pb-12 lg:py-8 rounded-none mt-15 md:mt-20 lg:mt-0 overflow-hidden max-lg:bg-gradient-to-b max-lg:from-background max-lg:via-background max-lg:dark:via-secondary/30 max-lg:via-secondary/10 max-lg:to-primary/40 max-lg:dark:to-secondary/60"
    >
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 md:gap-8 xl:gap-24 max-w-7xl">
        <motion.section
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="flex-1 space-y-6 text-center lg:text-left z-10"
        >
          <h2 className="text-2xl md:text-4xl 4xl:text-5xl font-aleo tracking-tight text-foreground">
            Mail and calendar. <br />
            Together in one view.
          </h2>
          <p className="text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Stop switching between apps. See your emails next to your meetings.
            Know exactly what&apos;s happening today without leaving your inbox.
          </p>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="relative flex-1 w-full flex justify-center lg:justify-end isolate sm:px-4 lg:px-0 lg:mb-8"
        >
          <div className="w-full max-w-sm 4xl:max-w-2xl rounded-none border border-border/30 bg-background overflow-hidden">
            <Card className="w-full min-h-64 lg:min-h-96 4xl:min-h-[60dvh] dark:bg-background backdrop-blur-sm overflow-hidden relative rounded-none border-0 ring-0">
            <div className="p-4 lg:px-8 lg:py-6">
              <div className="mb-6">
                <p className="text-sm text-foreground leading-relaxed 4xl:text-2xl">
                  Today: 4 meetings, 12 new emails. Focus on the client demo at 10:30.
                </p>
                <div
                  aria-hidden="true"
                  className="mt-4 h-px w-full shrink-0"
                  style={{
                    backgroundColor: "color-mix(in oklab, var(--foreground) 14%, transparent)",
                  }}
                />
              </div>

              <div className="flex flex-col gap-0">
                <AnimatedList
                  delay={1000}
                  reverse={false}
                  className="lg:gap-2 4xl:gap-8"
                >
                  {calendarEvents.map((item) => (
                    <CalendarItem
                      key={item.time}
                      time={item.time}
                      text={item.text}
                      color={item.color}
                    />
                  ))}
                </AnimatedList>

                <div className="mt-4 space-y-2">
                  <Skeleton className="h-2.5 rounded-none w-3/4 4xl:h-6 4xl:w-full dark:bg-white/40" />
                  <Skeleton className="h-2.5 rounded-none w-1/2 4xl:h-6 4xl:w-full dark:bg-white/40" />
                </div>
              </div>
            </div>

            <div className="absolute bottom-12 lg:bottom-14 left-0 right-0 flex justify-center z-20">
              <div className="relative">
                <div className="relative flex items-center gap-3 dark:bg-background bg-white px-3 md:px-5 py-2.5 rounded-none border border-border/30 4xl:px-10 4xl:py-5">
                  <Image
                    src="/logo/cosmos-icon-black.svg"
                    alt="Cosmos"
                    width={20}
                    height={20}
                    className="size-4 lg:size-6 4xl:size-10 dark:hidden"
                  />
                  <Image
                    src="/logo/cosmos-icon-white.svg"
                    alt="Cosmos"
                    width={20}
                    height={20}
                    className="size-4 lg:size-6 4xl:size-10 hidden dark:block"
                  />
                  <span className="text-xs md:text-sm font-medium text-foreground/90 4xl:text-2xl uppercase tracking-widest">
                    Syncing your day
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background via-background/80 to-transparent z-10 pointer-events-none" />
          </Card>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
}
