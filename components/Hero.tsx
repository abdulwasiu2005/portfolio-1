"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";

const MotionLink = motion.create(Link);
const tileColors = ["#D9D0BE", "#F8F5ED"];

const textVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (delay = 0) => ({
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
      delay,
    },
  }),
};

const mosaicVariants: Variants = {
  covered: {},
  revealed: {
    transition: {
    staggerChildren: 0.055,
    },
  },
};

const rowVariants: Variants = {
  covered: { opacity: 1 },
  revealed: {
    opacity: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[85vh] px-6 md:px-10 bg-color-[#D9D0BE] lg:px-14 xl:px-20 py-16 md:py-24 flex items-center scroll-mt-20"
    >
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        <div className="relative z-10 bg-color-[#D9D0BE]">
          <p className="text-xs md:text-sm tracking-[0.25em] text-accent font-medium mb-6">
            FULL-STACK DEVELOPER
          </p>

          <motion.h1
            variants={textVariants}
            initial="hidden"
            animate="visible"
           className="font-display text-6xl sm:text-7xl md:text-8xl xl:text-9xl leading-[0.9] tracking-tight text-primary">
            Building
            <br />
            for the
            <br />
            <span className="italic">web.</span>
          </motion.h1>

          <motion.p
           variants={textVariants}
           initial="hidden"
           animate="visible" 
           custom={0.9}
           className="mt-8 max-w-md text-base md:text-lg leading-relaxed text-foreground/75">
            I’m a developer passionate about building thoughtful,
            responsive and user-friendly digital experiences.
          </motion.p>

          <MotionLink
            href="#work"
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={1.8}
            className="inline-flex items-center mt-8 border-b border-primary pb-2 text-sm tracking-widest text-primary hover:text-accent hover:border-accent transition-colors"
          >
            VIEW MY WORK ↗
          </MotionLink>
        </div>

        
        <div className="relative w-full  max-w-70 sm:max-w-90 lg:max-w-lg mx-auto bg-secondary/40 z-1">
          <div className="relative isolate mx-auto w-full max-w-70 sm:max-w-90 lg:max-w-lg">
              <div className="absolute -top-8 -right-6 z-0 w-[125%] aspect-square rounded-full bg-secondary" />

              <div className="relative z-10 w-full overflow-hidden aspect-3/4">
                <Image
                    src="/images/portrait.png"
                    alt="Portrait of Abdulwasiu Mufutau"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    preload
                    className="object-cover object-top rounded-sm"
                />
            </div>
            </div>
           <motion.div
              variants={mosaicVariants}
              initial="covered"
              animate="revealed"
              className="absolute inset-0 grid grid-rows-12">
              {
                Array.from({ length: 12 })
                .map((_, rowIndex) => (
                  <motion.div
                    variants={rowVariants}
                    key={rowIndex} 
                    className="grid grid-cols-10">
                    {
                      Array.from({ length: 10 })
                      .map((_, index) => (
                        <div
                          key={index}
                          style={{ backgroundColor: tileColors[(rowIndex + index) % 2] }}
                        ></div>
                      ))
                    }
                  </motion.div>
                ))
              }              
           </motion.div>
        </div>

      </div>
    </section>
  );
}
