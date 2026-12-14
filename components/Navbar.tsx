"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";

const NAV_LINKS = [
  { label: "Work", href: "/#work"},
  { label: "About", href: "/#about"},
  { label: "Experience", href: "/#experience"},
  { label: "Blog", href: "/blog"}
]; 

const menuVariants: Variants = {
  hidden: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.25,
      ease: "easeInOut",
      when: "afterChildren",
    },
  },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.3, 
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.06,
    },
  },
};

const linkVariants: Variants = {
  hidden: { opacity: 0, y: -8 },
  visible: { opacity: 1, y: 0 },
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full border-b border-secondary sticky top-0 z-100 bg-background/75 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="w-full px-6 md:px-10 lg:px-14 xl:px-20 py-5 grid grid-cols-[1fr_auto_1fr] items-center"
      >
    
        <Link
          href="/#home"
          className="justify-self-start font-display text-xl font-bold text-primary"
        >
          AM.
        </Link>

        <ul className="hidden md:flex items-center gap-6 text-xs font-medium tracking-widest text-primary">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
            <Link href={link.href} className="uppercase hover:text-accent transition-colors">
              {link.label}
            </Link>
          </li>
          ))}
        </ul>

        <Link
          href="#contact"
          className="hidden uppercase justify-self-end md:flex items-center gap-1 text-xs font-medium tracking-widest text-primary hover:text-accent transition-colors"
        >
          contact
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="rounded-md p-2 md:hidden col-start-3 justify-self-end"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
        <motion.div
        key="mobile-menu"
        variants={menuVariants}
        initial="hidden"
        animate="visible"
        exit="hidden"
        className="border-t border-secondary overflow-hidden bg-background text-xs font-medium tracking-widest text-primary hover:text-accent transition-colors md:hidden">
          <ul className="flex flex-col gap-4 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <motion.li key={link.href} variants={linkVariants}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block uppercase py-1 hover:text-accent"
                >
                  {link.label}
                </Link>
              </motion.li>
            ))}
          </ul>
          <motion.a
          href="#contact"
          onClick={() => setIsOpen(false)}
          variants={linkVariants}
          className=" block uppercase px-4 pb-4"
        >
          contact</motion.a>
        </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
}
