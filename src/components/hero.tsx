"use client";

import { motion } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { useVariant } from "./variant-context";
import Link from "next/link";
import { cn } from "@/lib/utils";

const APP_URL = "http://cosmos-pi-beige.vercel.app";

export default function Hero() {
  const variant = useVariant();
  return (
    <div className="mx-2 md:mx-4 lg:mx-6 mt-24">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative isolate flex flex-col gap-16 md:gap-4 items-center justify-center lg:w-[95dvw] mx-auto pt-16 md:pt-20 pb-8 md:px-12 lg:pl-12 xl:pl-20 min-h-[75vh] overflow-hidden rounded-4xl"
      >
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-0 -z-10 bg-hero-radial-light dark:bg-hero-radial-dark 
             [--bg-pos:5%] lg:[--bg-pos:5%] 
             [--bg-mid:55%] md:[--bg-mid:45%] 
             [--bg-mid-alt:75%] lg:[--bg-mid-alt:70%]"
        />
        <section className="flex flex-col gap-6 md:gap-8 z-10 text-center items-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-3xl md:text-[2.7rem] xl:text-5xl font-aleo"
          >
            {variant.hero.tagline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="text-base max-w-sm md:max-w-md lg:max-w-lg 4xl:text-2xl 4xl:max-w-2xl"
          >
            {variant.hero.subheadline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          >
            <Link
              href={APP_URL}
              className={cn(
                buttonVariants({ size: "lg" }),
                "4xl:text-2xl 4xl:px-6 4xl:h-16 hover:bg-white hover:text-foreground dark:hover:bg-secondary/80 dark:hover:text-foreground"
              )}
            >
              {variant.hero.cta}
            </Link>
          </motion.div>
        </section>
      </motion.div>
    </div>
  );
}
