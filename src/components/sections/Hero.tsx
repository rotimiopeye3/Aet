import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import MagneticButton from '../ui/MagneticButton';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 3D Entrance Sequence
      gsap.from('.char', {
        z: 400,
        y: 150,
        rotateX: -90,
        opacity: 0,
        duration: 2,
        stagger: 0.03,
        ease: 'power4.out',
        delay: 0.5,
      });

      gsap.from('.hero-sub', {
        z: -100,
        opacity: 0,
        duration: 1.5,
        ease: 'power2.out',
        delay: 1.8,
      });

      gsap.from('.cta-btn', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 2.2,
      });

      // Mouse Tilt Animation
      const handleMouseMove = (e: MouseEvent) => {
        if (!heroTextRef.current) return;
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 40;
        const yPos = (clientY / window.innerHeight - 0.5) * 40;

        gsap.to(heroTextRef.current, {
          rotateY: xPos,
          rotateX: -yPos,
          duration: 1,
          ease: 'power2.out'
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      ref={containerRef} 
      id="hero"
      className="relative h-screen flex flex-col items-center justify-center px-12 overflow-hidden bg-[#050505]"
      style={{ perspective: '2000px' }}
    >
      <div ref={heroTextRef} className="z-10 text-center relative pointer-events-none" style={{ transformStyle: 'preserve-3d' }}>
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-md hero-sub">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-[9px] uppercase tracking-widest text-zinc-300 font-medium">Available for Project — 2026</span>
        </div>

        <div className="overflow-hidden mb-0">
          <h1 className="text-[12vw] sm:text-[10rem] font-display font-black leading-[0.85] tracking-tighter uppercase italic text-white flex flex-wrap justify-center">
            {"AETHER".split("").map((char, i) => (
              <span key={i} className="char inline-block">{char}</span>
            ))}
          </h1>
        </div>
        <div className="overflow-hidden">
          <h1 className="text-[12vw] sm:text-[10rem] font-display font-black leading-[0.85] tracking-tighter uppercase text-transparent text-outline flex flex-wrap justify-center mb-12">
            {"STUDIO".split("").map((char, i) => (
              <span key={i} className="char inline-block">{char}</span>
            ))}
          </h1>
        </div>
        
        <div className="hero-sub flex justify-center items-center gap-6 text-zinc-500 text-[10px] font-mono uppercase tracking-[0.4em] mb-12">
          <span>CREATIVE DEVELOPER</span>
          <span className="w-1 h-1 bg-accent rounded-full"></span>
          <span>MOTION DESIGNER</span>
        </div>

        <div className="cta-btn flex justify-center mt-4">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={scrollToProjects}>
            <div className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center transition-all group-hover:bg-white group-hover:text-black hover:scale-110">
              <ArrowDown className="w-5 h-5" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-400 group-hover:text-white transition-colors">Discover Work</span>
          </div>
        </div>
      </div>
    </section>
  );
}
