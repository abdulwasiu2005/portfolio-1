import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Thoughts and articles of Abdulwasiu Mufutau as a developer.",
};

export default function BlogPage() {
    return (
        <>
            <Navbar />
            <Blog />
            <Contact />
        </>
    )
}