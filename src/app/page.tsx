import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Philosophy from "@/components/sections/Philosophy";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Architecture from "@/components/sections/Architecture";
import Leadership from "@/components/sections/Leadership";
import JapanExperience from "@/components/sections/JapanExperience";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Philosophy />
        <Skills />
        <Experience />
        <Projects />
        <Architecture />
        <Leadership />
        <JapanExperience />
        <Blog />
        <Contact />
      </main>

      <Footer />
    </>
  );
}