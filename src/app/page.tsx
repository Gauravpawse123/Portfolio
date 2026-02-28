import type { Metadata } from "next";

import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Tools from "@/components/Tools";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Resume from "@/components/Resume";

export const metadata: Metadata = {
  title: "Home",
  description: "Welcome to my portfolio",
};

export default function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <Tools />
      <Projects />
      <Experience />
      <Contact />
      <Resume />
    </>
  );
}