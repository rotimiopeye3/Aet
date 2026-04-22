import { motion } from 'motion/react';
import MagneticButton from './ui/MagneticButton';
import { Menu } from 'lucide-react';

export default function Navbar() {
  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#projects' },
    { name: 'Expertise', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1 }}
      className="fixed top-0 left-0 w-full z-[100] px-12 py-10 flex justify-between items-center mix-blend-difference pointer-events-none"
    >
      <div className="flex items-center gap-2 pointer-events-auto">
        <div className="w-2.5 h-2.5 bg-accent rounded-full"></div>
        <a href="/" className="font-display font-bold text-xl tracking-tighter text-white uppercase">AETHER.</a>
      </div>

      <div className="hidden md:flex gap-10 text-[11px] font-medium tracking-[0.2em] uppercase text-zinc-500 pointer-events-auto">
        {navItems.map((item) => (
          <MagneticButton key={item.name}>
            <a 
              href={item.href} 
              className="hover:text-white transition-colors"
            >
              {item.name}
            </a>
          </MagneticButton>
        ))}
      </div>

      <div className="md:hidden pointer-events-auto">
        <MagneticButton>
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white">
            <Menu size={20} />
          </div>
        </MagneticButton>
      </div>
    </motion.nav>
  );
}
