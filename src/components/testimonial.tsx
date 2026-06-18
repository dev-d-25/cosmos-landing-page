"use client";
import { motion } from "motion/react";
import TestimonialCard from "./testimonial-card";
import { useVariant } from "./variant-context";

export default function Testimonial() {
  const variant = useVariant();
  return (
    <div className="pt-30 pb-12 lg:pt-54 px-4 max-w-6xl 4xl:max-w-[90rem] mx-auto flex flex-col gap-12">
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="space-y-4 text-center"
      >
        <h2 className="text-2xl font-normal font-aleo tracking-tight text-foreground md:text-4xl 4xl:text-6xl">
          {variant.testimonials.heading}
        </h2>
      </motion.section>

      <section className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="md:col-span-3 h-full"
        >
          <TestimonialCard
            logo="https://cdn.brandfetch.io/id6B0ZV-R2/theme/light/logo.svg?c=1bxid64Mup7aczewSAYMX&t=1733967977437"
            quote="I switched to Cosmos last month and my inbox anxiety is gone. I open it, reply to what matters, close it. That's it."
            author="Sarah Kim"
            role="Product Designer"
            avatarSrc="/illustrations/avatar-1.svg"
            className="h-full justify-between md:max-h-127"
          />
        </motion.div>

        <div className="md:col-span-3 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          >
            <TestimonialCard
              quote="The calendar view inside the mail app is exactly what I needed. No more tab switching between Gmail and Google Calendar."
              author="Marcus Johnson"
              role="Startup Founder"
              avatarSrc="/illustrations/avatar-2.svg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          >
            <TestimonialCard
              quote="Keyboard shortcuts for everything. I feel like a hacker but for email. Seriously can't go back to Gmail's UI."
              author="Alex Rivera"
              role="Senior Engineer"
              avatarSrc="/illustrations/avatar-3.svg"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
