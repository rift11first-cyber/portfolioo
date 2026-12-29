import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import OpenSource from "./components/OpenSource";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Achievements from "./components/Achievements";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)] font-sans text-[var(--fg)]">
      <Navbar />

      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(600px circle at 80% -10%, rgba(255,255,255,0.045), transparent 60%), radial-gradient(500px circle at -10% 40%, rgba(255,255,255,0.03), transparent 60%)",
        }}
      />

      <main className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
        <Hero />
        <About />
        <OpenSource />
        <Projects />
        <Research />
        <Achievements />
        <Skills />
        <Contact />
      </main>

      <Footer />

      <motion.a
        href="#top"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        aria-label="Back to top"
        className="fixed bottom-5 right-5 z-50 grid size-9 place-items-center rounded-full border border-[var(--line)] bg-[var(--chip)] text-[var(--muted)] backdrop-blur transition-colors hover:text-[var(--fg)]"
      >
        <ArrowDownRight size={15} className="-rotate-180" />
      </motion.a>
    </div>
  );
}
