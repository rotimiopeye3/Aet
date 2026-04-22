/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SmoothScroll from './components/SmoothScroll';
import Cursor from './components/ui/Cursor';
import { HeroCanvas } from './components/canvas/Scene';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Contact from './components/sections/Contact';

// Note: I'll use relative imports based on the file structure created.
// In the create_file calls, I used /src/components/sections/Hero.tsx etc.
// But some components might be in /src/components directly.
// Let's verify paths.

export default function App() {
  return (
    <SmoothScroll>
      <div className="relative">
        <div className="bg-grain" />
        <div className="grid-overlay">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="grid-line" />
          ))}
        </div>
        <HeroCanvas />
        <Cursor />
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
    </SmoothScroll>
  );
}
