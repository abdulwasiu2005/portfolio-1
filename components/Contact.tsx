"use client";

import { ArrowUpRight, LoaderCircle, X } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaGithub, FaLinkedin, FaXTwitter, FaPhone, FaEnvelope, FaCode } from "react-icons/fa6";

export default function Contact() {
    const [year, setYear] = useState(2026);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);

    const closeModal = () => {
        setIsModalOpen(false);
        setStatusMessage("");
        setIsSuccess(false);
    };

    useEffect(() => {
        setYear(new Date().getFullYear());
        
        if(!isModalOpen) return;

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if(e.key === "Escape") {
                setIsModalOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        }
    }, [isModalOpen]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        setStatusMessage("Sending...");
        setIsSuccess(false);

        const form = event.currentTarget;
        const formData = new FormData(form);
        const payload = Object.fromEntries(formData.entries());

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if(!response.ok) {
                setIsSuccess(false);
                setStatusMessage(data.error || data.message || "Something went wrong.");
                return;
            }

            setIsSuccess(true);
            setStatusMessage("Your message has been sent successfully");

            form.reset();

            setTimeout(() => {
                setIsModalOpen(false);
                setStatusMessage("");
                setIsSuccess(false);
            }, 2500);

        } catch(error) {
            console.error(error);
            setIsSuccess(false);
            setStatusMessage("Network error. Please check your connection and try again...");
            
        } finally {
            setIsSubmitting(false);
        }

    };

    return (
        <section id="contact" className="bg-primary text-secondary scroll-mt-20">
            <div className="mx-auto w-full max-w-[1600px] flex flex-col min-h-[85vh] px-6 md:px-10 lg:px-14 xl:px-20 py-24 md:py-32">

                <div className="flex-1">

                    {/* links */}
                    <div className="flex flex-wrap items-center justify-end mb-8">
                        <ul className="flex items-center flex-wrap gap-5">
                            <li>
                                <Link
                                href="https://github.com/abdulwasiu2005"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit my Github profile"
                                className="text-secondary hover:text-accent transition-colors"
                                >
                                    <div className="hidden lg:flex lg:items-center lg:gap-1 lg:text-xs lg:font-medium lg:tracking-widest">
                                        <span>Github</span> 
                                        <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                                    </div>
                                    <FaGithub className="h-5 w-5 lg:hidden" aria-hidden="true" />
                                </Link>
                            </li>
                            <li>
                                <Link
                                href="https://www.linkedin.com/in/abdulwasiu-mufutau-717372426/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit my Linkedin profile"
                                className="text-secondary hover:text-accent transition-colors"
                                >
                                    <div className="hidden lg:flex lg:items-center lg:gap-1 lg:text-xs lg:font-medium lg:tracking-widest">
                                        <span>LinkedIn</span> 
                                        <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                                    </div>
                                    <FaLinkedin className="h-5 w-5 lg:hidden" aria-hidden="true" />
                                </Link>
                            </li>
                            <li>
                                <Link
                                href="https://x.com/noob_dev01"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit my X (formerly Twitter) profile"
                                className="text-secondary hover:text-accent transition-colors"
                                >
                                    <div className="hidden lg:flex lg:items-center lg:gap-1 lg:text-xs lg:font-medium lg:tracking-widest">
                                        <span>X(Twitter)</span> 
                                        <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                                    </div>
                                    <FaXTwitter className="h-5 w-5 lg:hidden" aria-hidden="true" />
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* heading and contact */}
                    <div>
                        <p className="text-sm tracking-[0.2em] text-accent mb-8">05 / GET IN TOUCH</p>
                        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-8">
                            <span className="block bg-linear-to-r from-secondary via-[#B8C5BB] to-primary bg-clip-text text-transparent">Curious about what we can create together?</span>
                            <span className="block bg-linear-to-r from-secondary via-[#B8C5BB] to-primary bg-clip-text text-transparent">Let's bring something meaningful to life.</span>
                        </h2>
                        <button
                        type="button"
                        onClick={() => {
                            setStatusMessage("");
                            setIsSuccess(false);
                            setIsModalOpen(true)
                        }}
                        className="bg-secondary text-primary border border-secondary rounded-full px-6 py-3 mr-4 mb-4 hover:bg-accent transition-all duration-300">Get in touch</button>
                        <span className="inline-flex items-center gap-2 leading-none">
                            <span className="size-2 shrink-0 rounded-full bg-accent"></span>
                            Open to opportunities
                        </span>
                    </div>
                    
                </div>

                {/* Footer */}
                <div className="mt-16 lg:mt-40 border-t border-secondary/30 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">

                    <div>
                        <p className="hidden lg:text-xs lg:tracking-widest lg:text-secondary/60 lg:mb-2">PHONE</p>
                        <FaPhone aria-hidden="true" />
                        <a href="tel:+2349014069639" className="text-xs hover:text-accent transition-colors">
                            +234 901 406 9639
                        </a>
                    </div>

                    <div className="justify-self-center">
                        <p className="hidden lg:text-xs lg:tracking-widest lg:text-secondary/60 lg:mb-2">EMAIL</p>
                        <FaEnvelope aria-hidden="true" />
                        <a href="mailto:abdulwasiumufutau69639@gmail.com" className="break-all text-xs hover:text-accent transition-colors">
                            abdulwasiumufutau69639@gmail.com
                        </a>
                    </div>

                    <div className="justify-self-end">
                        <p className="hidden lg:text-xs lg:tracking-widest lg:text-secondary/60 lg:mb-2">CREDIT</p>
                        <FaCode aria-hidden="true" />
                        <p className="text-xs">Designed and developed by <Link href="/#about" className="underline hover:text-accent transition-colors">me</Link>.</p>
                    </div>

                </div>
                <p className="text-xs tracking-widest text-secondary/60 text-center mt-16">
                     © {year} Abdulwasiu Mufutau. All rights reserved.
                </p>
 
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        role="dialog"
                        aria-modal="true"
                        onClick={closeModal}
                        className="fixed inset-0 z-500 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl bg-background text-primary p-6 sm:p-8 shadow-2xl"
                        >
                            <div className="flex items-start justify-between mb-8">
                                <div>
                                    <p className="text-xs tracking-[0.2em] text-accent mb-3">
                                        LET'S CONNECT
                                    </p>
                                    <h2 className="font-display text-3xl sm:text-4xl">
                                        Let's talk.
                                    </h2>
                                    <p className="text-sm text-primary/60 mt-2">
                                        Have a question or an opportunity? Send me a message.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    aria-label="Close contact form"
                                    className="p-2 hover:text-accent transition-colors"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                           
                            <form
                                onSubmit={handleSubmit}
                                className="flex flex-col gap-5">

                                <div>
                                    <label htmlFor="userName" className="block text-sm font-medium mb-2">
                                        Your name
                                    </label>
                                    <input
                                        type="text"
                                        id="userName"
                                        name="name"
                                        placeholder="John Doe"
                                        required
                                        className="w-full bg-transparent border border-secondary rounded-md px-4 py-3 text-sm outline-none focus:border-accent transition-colors"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="userEmail" className="block text-sm font-medium mb-2">
                                        Email address
                                    </label>
                                    <input
                                        type="email"
                                        id="userEmail"
                                        name="email"
                                        placeholder="john@example.com"
                                        required
                                        className="w-full bg-transparent border border-secondary rounded-md px-4 py-3 text-sm outline-none focus:border-accent transition-colors"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        placeholder="What would you like to discuss?"
                                        required
                                        className="w-full bg-transparent border border-secondary rounded-md px-4 py-3 text-sm outline-none focus:border-accent transition-colors"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        placeholder="Write your message here..."
                                        required
                                        className="w-full resize-y bg-transparent border border-secondary rounded-md px-4 py-3 text-sm outline-none focus:border-accent transition-colors"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-primary text-secondary rounded-md py-3 flex items-center justify-center gap-2 hover:bg-accent transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <LoaderCircle size={18} className="animate-spin" />
                                            Sending...
                                        </>
                                        ) : (
                                         <>
                                            Send Message
                                            <ArrowUpRight size={18} />
                                         </>
                                        )}
                                </button>
                                {statusMessage !== "" && !isSubmitting && (
                                    <p 
                                        role="status"
                                        aria-live="polite"
                                        className={`text-sm font-medium mt-1 ${
                                            isSubmitting ?
                                                "text-primary/60" : isSuccess ?
                                             "text-green-700" : "text-red-600"
                                        }`}
                                    >
                                        {statusMessage}
                                    </p>
                                )}
                            </form>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>


        </section>
    )
}