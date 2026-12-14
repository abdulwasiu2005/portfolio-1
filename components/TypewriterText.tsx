"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";

export default function TypewriterText() {
    const text = "Building thoughtful experiences for the web.";

    const [displayedText, setDisplayedText] = useState("");
    const [isTyping, setisTyping] = useState(false);
    const paragraphRef = useRef<HTMLDivElement>(null);

    const isInView = useInView(paragraphRef, {
        once: false,
        amount: 0.25,
    });

    useEffect(() => {
        if (!isInView) {
            setDisplayedText("");
            return;
        }

        let index = 0;

        const intervalId = setInterval(() => {
            index += 1;

            setDisplayedText(text.slice(0, index));
            setisTyping(true);

            if (index >= text.length) {
                clearInterval(intervalId);
                setisTyping(false);
            }
        }, 80);

        return () => clearInterval(intervalId);
    }, [isInView]);

    return (
        <div ref={paragraphRef}>
            <motion.p>
                {displayedText}
                {isTyping && 
                    <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="inline-block ml-1"
                >
                    |
                </motion.span>
                }
            </motion.p>
        </div>
    );
}