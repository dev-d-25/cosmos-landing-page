"use client";

import { Sparkle } from "lucide-react";
import { motion } from "motion/react";
import FeatureCard from "./feature-card";
import ToolFeature from "./tool-feature";
import TranscriptionFeature from "./transcription-feature";
import { useVariant } from "./variant-context";
import { BrainAsset } from "./brain-asset";
import { CalendarAsset } from "./calendar-asset";
import { MailSparkleAsset } from "./mail-sparkle-asset";

const ASSETS = [<BrainAsset />, <CalendarAsset />, <MailSparkleAsset />];

export default function Features() {
  const variant = useVariant();
  const features = variant.features.items.map((item, i) => ({
    ...item,
    asset: ASSETS[i] ?? <Sparkle />,
  }));

  return (
    <div className="flex flex-col gap-8 items-center justify-center p-4">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-3xl md:text-4xl 4xl:text-6xl font-aleo text-center"
      >
        {variant.features.heading}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        className="text-lg text-center max-w-2xl text-muted-foreground 4xl:text-3xl 4xl:max-w-6xl"
      >
        {variant.features.subheading}
      </motion.p>
      <section className="flex flex-wrap items-stretch justify-center gap-4 max-md:pt-8 md:gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            className="flex"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.5,
              delay: 0.2 + index * 0.15,
              ease: "easeOut",
            }}
          >
            <FeatureCard
              key={feature.title}
              feature={{
                title: feature.title,
                description: feature.description,
                asset: feature.asset,
              }}
            />
          </motion.div>
        ))}
      </section>
      <ToolFeature />
      <TranscriptionFeature />
    </div>
  );
}
