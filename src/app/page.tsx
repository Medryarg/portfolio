import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Expertise } from "@/components/Expertise";
import { Works } from "@/components/Works";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Skills } from "@/components/Skills";
import { Process } from "@/components/Process";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Works />
      <ExperienceTimeline />
      <Skills />
      <Process />
      <ContactSection />
    </>
  );
}
