import { blogPosts } from "@/data/blogData";
import { notFound } from "next/navigation";
import Image from "next/image";
import CodeBlock from "@/components/CodeBlock";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const article = blogPosts.find((article) => article.slug === slug);
    const description = article?.excerpt || "A blog article";

    if (!article) {
        notFound();
    }

    return {
        title: article.title,
        description: description,
        openGraph: {
            title: article.title,
            description: description,
            type: "article",
            images: article.image ? [article.image] : [],
        },
        alternates: {
            canonical: `/blog/${article.slug}`,
        }
    }
};

export async function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.slug,
    }));
};

async function BlogPostContent({ params }: Props) {
    const { slug } = await params;
    const post = blogPosts.find((article) => article.slug === slug);

    if (!post) {
        notFound();
    }

    return(
        <main className="bg-background text-primary min-h-screen">
            <div className="mx-auto w-full max-w-[1600px] px-6 md:px-10 lg:px-14 xl:px-20 py-24 md:py-32">
                <Link 
                href="/blog"
                className="inline-flex items-center gap-1 tracking-widest text-primary/80 hover:text-accent transition-colors"
                >
                    <ArrowLeft size={18} />
                    Back to all articles
                </Link>
                <article className="max-w-3xl mx-auto py-12">
                <header className="mb-8 pb-4 border-b border-secondary">
                    <div className="flex items-center gap-3 text-sm text-primary/60 mb-3">
                        <span className="font-semibold text-accent uppercase">
                            {post.category}
                        </span>
                        <span>•</span>
                        <time dateTime={post.date}>
                            {new Date(post.date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </time>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight text-primary">
                    {post.title}
                    </h1>
                </header>

                {post.image && (
                    <div className="relative w-full aspect-video mb-8 rounded-xl overflow-hidden">
                        <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                )}

                <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-primary prose-h2:text-4xl prose-h3:text-2xl prose-p:text-primary/80 prose-p:leading-relaxed prose-strong:text-primary prose-li:text-primary/80 prose-ul:marker:text-accent prose-a:text-accent prose-a:no-underline hover:prose-a:underline
                ">
                    {post.content.map((block, index) => {
                        switch (block.type) {
                            case "paragraph":
                                return (
                                    <p key={index}>
                                        {block.text}
                                    </p>
                                );

                            case "heading":
                                return block.level === 2 ? (
                                    <h2 key={index}>{block.text}</h2>
                                ) : (
                                    <h3 key={index}>{block.text}</h3>
                                );

                            case "list":
                                return (
                                    <ul key={index}>
                                        {block.items.map((item, itemIndex) => (
                                            <li key={itemIndex}>{item}</li>
                                        ))}
                                    </ul>
                                );

                            case "code":
                                return (
                                    <CodeBlock
                                        key={index}
                                        code={block.code}
                                        language={block.language}
                                    />
                                );

                            default:
                                return null;
                        }
                    })}
                </div>
                <footer className="border-t border-secondary mt-16 pt-6 flex items-center justify-between">
                    <Link 
                href="/blog"
                className="inline-flex items-center gap-1 tracking-widest text-primary/80 hover:text-accent transition-colors"
                >
                    <ArrowLeft size={18} />
                    Back
                </Link>
                <p className="italic text-primary/80 leading-relaxed tracking-wider">Thanks for reading.</p>
                </footer>
            </article>
            </div>
        </main>
    )
};

export default function BlogPostPage({ params }: Props) {
    return (
        <Suspense fallback={<div className="max-w-3xl mx-auto px-4 py-12">Loading post...</div>}>
            <BlogPostContent params={params} />
        </Suspense>
    )
}