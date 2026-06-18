"use client";

import { useMediaQuery } from "@/hooks/use-media-query";
import { StaticImageType } from "@/types/components/image";
import { motion, type Variants } from "motion/react";
import Image from "next/image";

export default function LogoCloud() {
  const is4xl = useMediaQuery("(min-width: 2560px)");
  const logos: StaticImageType[] = [
    {
      name: "Corsair",
      image: "/logo/corsair-wordmark.png",
      size: {
        width: is4xl ? 200 : 160,
        height: is4xl ? 60 : 48,
      },
    },
    {
      name: "ChaiCode",
      image: "/logo/chaicode-light.svg",
      size: {
        width: is4xl ? 120 : 96,
        height: is4xl ? 120 : 96,
      },
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-10 md:gap-6 items-center justify-center pt-20 pb-8 mt-4 max-w-6xl 2xl:max-w-full mx-auto"
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-center font-aleo font-light text-2xl md:text-3xl 4xl:text-4xl"
      >
        Trusted by teams who ship fast
      </motion.p>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap items-center justify-center gap-6 md:gap-8 lg:gap-12"
      >
        {logos.map((logo) => (
          <motion.div
            key={logo.name}
            variants={itemVariants}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <Image
              src={logo.image}
              alt={logo.name}
              className="opacity-60 hover:opacity-100 transition-opacity"
              width={logo.size?.width}
              height={logo.size?.height}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
