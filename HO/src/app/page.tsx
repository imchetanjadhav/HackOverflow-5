import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Tracks } from "@/components/sections/Tracks";
import { Timeline } from "@/components/sections/Timeline";
import { Stunts } from "@/components/sections/Stunts";
import { Submission } from "@/components/sections/Submission";
import { Prizes } from "@/components/sections/Prizes";
import { Sponsors } from "@/components/sections/Sponsors";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Tracks />
        <Timeline />
        <Stunts />
        <Submission />
        <Prizes />
        <Sponsors />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
