import About from "@/app/components/About";
import Contact from "@/app/components/Contact";
import Experience from "@/app/components/Experience";
import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import Hero from "@/app/components/Hero";
import LifeSkills from "@/app/components/LifeSkills";
import TechSkills from "@/app/components/TechSkills";
import Integration from "./components/Integration";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <Header />
      <main className="flex-1">
        <Hero />
        <TechSkills />
        <LifeSkills />
        <Integration />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
