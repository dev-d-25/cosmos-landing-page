"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "motion/react";
import Image from "next/image";
import { useVariant } from "./variant-context";

export default function ToolFeature() {
  const variant = useVariant();
  const integrations: { name: string; src: string }[] = [
    { name: "Gmail", src: "/logo/gmail.svg" },
    { name: "Google Calendar", src: "/logo/google-calendar.svg" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full lg:py-20 4xl:py-32"
    >
      <Card className="w-full min-h-96 lg:gap-12 flex flex-col items-center justify-center dark:bg-background max-md:ring-0 dark:ring-1 shadow-none lg:py-18 4xl:gap-24 p-8">
        <div className="flex items-center justify-center gap-3">
          {integrations.map((tool) => (
            <div
              key={tool.name}
              className="flex items-center justify-center border border-border p-3 bg-background w-14 h-14 4xl:w-20 4xl:h-20"
            >
              {tool.src.endsWith(".svg") ? (
                <Image
                  src={tool.src}
                  alt={tool.name}
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="text-xs font-semibold tracking-widest uppercase">
                  {tool.name}
                </span>
              )}
            </div>
          ))}
        </div>
        <CardContent className="flex flex-col gap-4 items-center justify-center w-full p-0">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.5,
              delay: 0.3,
              ease: "easeOut",
            }}
            className="text-center text-3xl md:text-4xl font-aleo 4xl:text-5xl"
          >
            {variant.tools.heading}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.5,
              delay: 0.4,
              ease: "easeOut",
            }}
            className="text-center text-muted-foreground text-lg md:text-base max-w-lg 4xl:text-3xl 4xl:max-w-4xl"
          >
            {variant.tools.subheading}
          </motion.p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
