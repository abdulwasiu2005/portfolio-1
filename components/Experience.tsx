
export default function Experience() {
    return (
        <section id="experience" className="bg-background text-primary scroll-mt-20">
            <div className="mx-auto w-full max-w-[1600px] min-h-auto px-6 md:px-10 lg:px-14 xl:px-20 py-24 md:py-32">

                <div>
                    <p className="text-sm tracking-[0.2em] text-accent mb-4">
                        03 / EXPERIENCE
                    </p>
                    <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-4">
                        Where I've been building.
                    </h2>
                </div>

                {/* Desktop timeline */}
                <div className="relative hidden lg:block h-10">
                    <div className="absolute border-t border-secondary top-1/2 w-full"></div>

                    <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 size-2 rounded-full bg-accent"></div>
                    <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 size-2 rounded-full bg-accent"></div>

                    <div className="absolute top-[calc(50%+4px)] left-1/4 h-10 border-r border-secondary"></div>
                    <div className="absolute top-[calc(50%+4px)] left-3/4 h-10 border-r border-secondary"></div>
                </div>

                {/* Experience entries */}
                <div className="relative mt-8 lg:mt-0">

                    {/* Mobile and tablet vertical timeline */}
                    <div className="absolute lg:hidden left-0.75 top-2 bottom-2 border-l border-secondary"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-10 lg:gap-x-0">

                        {/* Entry 1 */}
                        <div className="relative w-full max-w-md mx-0 lg:mx-auto py-6 pl-8 lg:pl-0">
                            <div className="absolute lg:hidden left-0 top-6 size-2 rounded-full bg-accent"></div>

                            <h3 className="font-bold">
                                Independent Developer
                            </h3>

                            <span className="text-primary/50 italic text-sm leading-relaxed tracking-widest block mt-2">
                                MAY 2023 — PRESENT
                            </span>

                            <p className="text-accent mt-1">
                                Personal Projects
                            </p>

                            <p className="mt-3 leading-relaxed">
                                Building personal web applications to develop practical software engineering skills, explore technologies, and solve real-world problems.
                            </p>

                            <span className="block mt-4 text-sm text-foreground/70">
                                Selected projects: Mchopify, Book Notes, Blog Hub.
                            </span>
                        </div>

                        {/* Entry 2 */}
                        <div className="relative w-full max-w-md mx-0 lg:mx-auto py-6 pl-8 lg:pl-0">
                            <div className="absolute lg:hidden left-0 top-6 size-2 rounded-full bg-accent"></div>

                            <h3 className="font-bold">
                                Junior Developer / Developer Assistant
                            </h3>

                            <span className="text-primary/50 italic text-sm leading-relaxed tracking-widest block mt-2">
                                OCTOBER 2026 — PRESENT
                            </span>

                            <p className="text-accent mt-1">
                                Onijekuje Chopify
                            </p>

                            <p className="mt-3 leading-relaxed">
                                Contributing to the development and ongoing maintenance of a web platform, including debugging issues and supporting improvements to the application.
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
