"use client";

import { ExternalLink,  } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { containerVariants, slideUpVariants } from "./About";
import { motion } from "motion/react";

type Project = {
    title: string;
    description: string;
    technologies: string[];
    image: string | null;
    liveUrl: string | null;
    githubUrl: string | null;
    status: "completed" | "coming-soon";
};

const projects: Project[] = [
    {
        title: "Mchopify",
        description: "A mini food menu webpage that simulates how typical food-ordering websites behave with add-to-cart options, increase/decrease of quantities and checkout. Inspired by Onijekuje-chopify.",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        image: "/images/mchopify.png",
        liveUrl: "https://mchopify.vercel.app/",
        githubUrl: "https://github.com/abdulwasiu2005/mchopify",
        status: "completed"
    },
    {
        title: "Blog-hub",
        description: "A simple web app that shows the implementation of CRUD operations to create, read, update and delete blog posts. With a CSS Bootstrap responsive landing page.",
        technologies: ["Javascript", "EJS", "Bootstrap", "Express"],
        image: "/images/blog-hub.png",
        liveUrl: null,
        githubUrl: "https://github.com/abdulwasiu2005/blog-hub",
        status: "completed"
    },
    {
        title: "Book Notes",
        description: "A website that keeps a list of books you've read and perform simple CRUD operations with Postgres database data persistence. It also dynamically recovers the book cover from Open Library API",
        technologies: ["CSS", "Javascript", "Express", "PostgreSQL", "Axios"],
        image: "/images/book-notes.png",
        liveUrl: "https://book-notes-five-ivory.vercel.app/",
        githubUrl: "https://github.com/abdulwasiu2005/book-notes",
        status: "completed"
    },
    {
        title: "NoteSpace",
        description: "A flexible notes workspace where users can import documents, create notes, and arrange their thoughts visually.",
        technologies: [],
        image: null,
        liveUrl: null,
        githubUrl: null,
        status: "coming-soon"
    },
];

export default function Work() {
    return (
      <section id="work" className="bg-background text-primary scroll-mt-20">

        <div className="min-h-[85vh] max-w-[1600px] mx-auto px-6 md:px-10 lg:px-14 xl:px-20 py-16 md:py-24 xl:py-32">
          <div className="mb-8 md:mb-12">
            <p className="text-sm tracking-[0.2rem] text-accent mb-6">02 / SELECTED WORK</p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight"> Things I've built.</h2>
            <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed">A selection of projects I've built while exploring different technologies, solving problems, and turning ideas into functional applications.</p>
          </div>

        <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{
                once: true,
                amount: 0.1,
            }}>
            {projects.map((project, index) => (
            <motion.article variants={slideUpVariants} key={project.title} className="grid grid-cols-1 gap-8 lg:grid-cols-10 lg:gap-12 py-12 lg:py-16 border-b border-secondary">
                <div className={`lg:col-span-6 lg:row-start-1 ${index % 2 === 1 ? "lg:col-start-5" : "lg:col-start-1"}`}>
                    <div className="w-full aspect-video overflow-hidden border border-secondary rounded-2xl">
                        {project.image ? (
                       <div>
                        {project.liveUrl ? (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="relative group block w-full h-full overflow-hidden aspect-video"
                                aria-label={`View ${project.title} live project`}
                                >
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    width={1850}
                                    height={950}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />

                                <span className="absolute inset-0 flex items-center justify-center bg-primary/40 text-background text-xs tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                    VIEW PROJECT
                                </span>
                                </a>
                        ) : 
                         <Image
                            src={project.image}
                            alt={project.title}
                            width={1850}
                            height={950}
                            className="w-full h-full object-cover aspect-video"
                        />
                        }
                       </div>
                        ) : (
                        <Image
                            src="/images/coming-soon.avif"
                            alt="Coming soon"
                            width={1850}
                            height={950}
                            className="w-full h-full object-cover"
                        />
                        )}
                    </div>
                </div>
                
                <div className={`lg:col-span-4 lg:row-start-1 ${index % 2 === 1 ? "lg:col-start-1" : "lg:col-start-7"}`}>
                    <div className="flex justify-between items-center gap-4 mb-6">
                        <h2 className="font-display text-2xl md:text-3xl italic">
                            {project.title}
                        </h2>

                        <span
                            className={`shrink-0 text-[10px] md:text-xs uppercase tracking-[0.15em] font-medium border-l-2 pl-3 py-1 ${
                            project.status === "completed"
                                ? "border-primary text-primary"
                                : "border-accent text-accent"
                            }`}
                        >
                            {project.status === "completed" ? "Completed" : "In progress"}
                        </span>
                    </div>
                    <p className="my-5 text-base md:text-lg leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span key={tech}
                            className="inline-flex items-center bg-secondary/30 border border-secondary rounded-full px-3 py-1.5 text-[11px] tracking-wide text-primary transition-colors duration-300 hover:bg:secondary"
                            >{tech}</span>
                        ))}
                    </div> 
                    <div className="flex flex-wrap justify-start items-center gap-6 mt-8">
                        {project.liveUrl && (
                            <a 
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                            >
                                LIVE DEMO
                                <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
                            </a>
                        ) 
                        }
                        {project.githubUrl && (
                            <a 
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 hover:text-accent transition-colors"
                            >
                                GITHUB
                                <FaGithub className="h-5 w-5" aria-hidden="true" />
                            </a>
                        ) 
                        }
                    </div>
                </div>
            </motion.article>
        ))}
        </motion.div> 

        </div>
      </section>
    )
}