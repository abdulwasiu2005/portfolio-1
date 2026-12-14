import About from "@/components/About";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";

export default function HomePage() {
  return(
    <>
       <Navbar />
       <main>
        <Hero />
        <About />
        <Work />
        <Experience />
        <Blog />
        <Contact />
       </main>
    </>
  )
}