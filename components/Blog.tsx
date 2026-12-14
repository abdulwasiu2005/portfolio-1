import { blogPosts } from "@/data/blogData";
import Image from "next/image";
import Link from "next/link";

export default function Blog() {
    return (
        <section id="blog" className="bg-background text-primary scroll-mt-20">
            <div className="mx-auto w-full max-w-[1600px] min-h-[85vh] px-6 md:px-10 lg:px-14 xl:px-20 py-24 md:py-32">
                <div className="mb-8 md:mb-12 border-b border-secondary pb-8 md:pb-10">
                    <p className="text-sm tracking-[0.2rem] text-accent mb-6">04 / THOUGHTS & ARTICLES</p>
                    <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight"> Notes from the process.</h2>
                    <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed">Thoughts on software development, things I'm learning, challenges I've encountered, and ideas worth sharing.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {blogPosts.map((post) => (
                        <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            aria-label={`Read ${post.title}`}
                            className="group block h-full rounded-xl border border-secondary bg-transparent text-primary/60 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-primary hover:shadow-lg"
                            >
                            <article className="flex h-full flex-col overflow-hidden rounded-xl">
                                <Image
                                src={post.image}
                                width={300}
                                height={200}
                                alt={post.excerpt || post.title}
                                className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                                />

                                <div className="flex flex-1 flex-col p-4">
                                <div className="flex items-center justify-between gap-2">
                                    <span className="rounded-full border border-secondary bg-secondary px-4 py-1.5 text-sm font-medium text-foreground">
                                    {post.category}
                                    </span>
                                    <span className="text-xs tracking-widest uppercase">
                                    {post.readTime} MIN READ
                                    </span>
                                </div>

                                <h3 className="mt-4 font-display text-xl font-semibold text-primary transition-colors group-hover:text-accent">
                                    {post.title}
                                </h3>

                                {post.excerpt && (
                                    <p className="mt-3 leading-relaxed tracking-tight text-foreground/80">
                                    {post.excerpt}
                                    </p>
                                )}

                                <time
                                    dateTime={post.date}
                                    className="mt-auto pt-4 text-xs tracking-widest uppercase"
                                >
                                    {new Date(post.date).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                    })}
                                </time>
                                </div>
                            </article>
                            </Link>
                    ) )}
                </div>

            </div>
        </section>
    )
}