import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import EngineeringStack from "@/components/EngineeringStack";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-bg text-text selection:bg-accent-dim selection:text-accent">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <EngineeringStack />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}