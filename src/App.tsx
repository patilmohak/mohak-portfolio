import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhatIDo } from './components/WhatIDo';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { CurrentlyLearning } from './components/CurrentlyLearning';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#07090e] text-slate-100 selection:bg-teal-500/30 selection:text-teal-200">
      {/* Desktop pointer ambient radial spotlight */}
      <CursorGlow />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <About />
        <WhatIDo />
        <Skills />
        <Projects />
        <CurrentlyLearning />
        <Journey />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
