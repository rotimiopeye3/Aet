import { motion } from 'motion/react';
import { Code2, Palette, Globe, Layers, Cpu, Zap } from 'lucide-react';

const SKILLS = [
  { name: 'Creative Development', icon: Code2, desc: 'Crafting complex animations and interactive experiences using modern JS frameworks.' },
  { name: 'Art Direction', icon: Palette, desc: 'Defining visual languages and aesthetic systems for high-end digital products.' },
  { name: 'Technical Architecture', icon: Cpu, desc: 'Building scalable, performant, and secure frontend infrastructures.' },
  { name: 'Motion Design', icon: Zap, desc: 'Implementing cinematic sequences and fluid transitions that feel natural.' },
  { name: 'Full-Stack Integration', icon: Layers, desc: 'Bridging the gap between front-end beauty and robust back-end logic.' },
  { name: 'Web 3.0 / XR', icon: Globe, desc: 'Exploring the future of the web through 3D renders and spatial computing.' },
];

export default function Skills() {
  return (
    <section id="skills" className="py-40 px-6 lg:px-20 bg-[#050505] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24">
          <h2 className="text-sm font-mono uppercase tracking-[0.5em] text-zinc-500 mb-4">02 / Expertise</h2>
          <h3 className="text-5xl sm:text-7xl font-display font-bold text-white tracking-tighter">TECHNICAL ARSENAL</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-t border-zinc-900">
          {SKILLS.map((skill, i) => (
            <motion.div 
              key={i}
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.02)' }}
              className="p-12 border-r border-b border-zinc-900 group transition-colors flex flex-col justify-between min-h-[350px] relative overflow-hidden"
            >
              <div className="z-10">
                <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-500 mb-8 group-hover:scale-110 group-hover:bg-accent group-hover:text-black transition-all duration-500">
                  <skill.icon size={22} />
                </div>
                <h4 className="text-2xl font-display font-semibold text-white mb-4 italic tracking-tight">{skill.name}</h4>
                <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed font-light">{skill.desc}</p>
              </div>

              <div className="text-[10px] font-mono text-zinc-800 self-end mt-8 tracking-widest font-bold">
                EXP // {String(i + 1).padStart(2, '0')}
              </div>
              
              {/* Decorative gradient bloom on hover */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-accent/5 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
