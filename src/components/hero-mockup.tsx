"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import InboxMockup from "./inbox-mockup";

export default function HeroMockup() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.3], [100, 0]);

  return (
    <div ref={ref} className="mx-2 md:mx-4 lg:mx-6 -mt-20">
      <motion.div
        style={{ opacity, y }}
        className="relative flex justify-center lg:w-[95dvw] mx-auto"
      >
        <div className="w-full max-w-4xl">
          <InboxMockup />
        </div>
      </motion.div>
    </div>
  );
}
