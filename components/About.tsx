"use client";

import { motion, type Variants } from "motion/react";
import TypewriterText from "./TypewriterText";

export const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.2,
        },
    },
};

export const slideUpVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0, 
        transition: {
            duration: 0.8,
            ease: "easeOut",
        },
    },
};

export default function About() {
    const skills = [
        "React & Next.js",
        "JavaScript & TypeScript",
        "Node.js & Express",
        "PostgreSQL & SQL",
        "Responsive UI",
        "REST APIs",
    ];

    return (
        <section id="about" className="bg-primary text-secondary scroll-mt-20">
            <div className="relative mx-auto w-full max-w-[1600px] min-h-[85vh] px-6 md:px-10 lg:px-14 xl:px-20 py-24 md:py-32 z-10">

                <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                    {/* Left column */}
                    <motion.div
                        variants={slideUpVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: false,
                            amount: 0.25,
                        }}
                        className="lg:col-span-5">
                        <p className="text-sm tracking-[0.2em] text-accent mb-8">
                            01 / ABOUT ME
                        </p>

                        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
                            I'm <span className="italic">Abdulwasiu</span> Mufutau.
                        </h2>
                    </motion.div>

                    {/* divider */}
                    <div className="absolute top-0 left-[41.666%] -translate-x-1/2 size-2 rounded-full bg-accent z-10 hidden lg:inline"></div>
                    <div className="absolute bottom-0 top-0 left-[41.666%] w-px bg-secondary/20 hidden lg:block select-none overflow-hidden">
                    </div>

                    {/* Right column */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: false,
                            amount: 0.25,
                        }}
                        className="lg:col-span-7 lg:pt-16">

                        <motion.div variants={slideUpVariants} className="font-display text-2xl md:text-3xl italic text-secondary mb-8">
                            <TypewriterText />
                        </motion.div>

                        <div className="space-y-5 text-base md:text-lg leading-relaxed border-b border-secondary/30 pb-10">
                            <motion.p variants={slideUpVariants}>
                                I'm a Full-Stack Developer passionate about creating
                                useful, responsive, and user-friendly web applications.
                                I enjoy working across the frontend and backend,
                                turning ideas into functional digital experiences.
                            </motion.p>

                            <motion.p variants={slideUpVariants}>
                                My approach combines curiosity, problem-solving,
                                and a commitment to writing clean, maintainable code.
                                I'm continuously learning, exploring new technologies,
                                and improving how I build for the web.
                            </motion.p>
                        </div>

                        {/* Technical focus */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            className="pt-8">
                            <motion.p variants={slideUpVariants} className="text-xs tracking-[0.2em] text-accent mb-5">
                                MY TECHNICAL FOCUS
                            </motion.p>

                            <ul className="flex flex-wrap gap-3">
                                {skills.map((skill) => (
                                    <motion.li
                                        variants={slideUpVariants}
                                        key={skill}
                                        className="border border-secondary/30 rounded-full px-4 py-2 text-sm transition-colors duration-300 hover:bg-secondary hover:text-primary"
                                    >
                                        {skill}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>

                    </motion.div>
                </div>

                {/* Bottom editorial detail */}
                    <div className="relative mt-12 md:mt-20 border-t border-secondary/20 pt-6 pb-4">

                        <div className="absolute -top-1 left-[41.666%] -translate-x-1/2 size-2 rounded-full bg-accent hidden lg:block"></div>

                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <span className="size-2 rounded-full bg-accent lg:hidden"></span>
                                <p className="text-[10px] md:text-xs tracking-widest">
                                    ALWAYS LEARNING. ALWAYS BUILDING.
                                </p>
                            </div>

                            <p className="text-[10px] md:text-xs tracking-widest">
                                01 — 02
                            </p>
                        </div>

                    </div>

                {/* watermark */}
                    <div className="absolute bottom-0 left-0 z-0 pointer-events-none select-none overflow-hidden">
                        <p className="font-display text-[200px] md:text-[300px] lg:text-[350px] leading-none text-secondary/7">AM.</p>
                    </div>
            </div>
        </section>
    );
}
