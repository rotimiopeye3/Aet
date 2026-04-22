import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const ctx = gsap.context(() => {
      // Reveal
      gsap.from('.about-reveal', {
        y: 100,
        z: -100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
        },
      });

      // Spatial Parallax
      gsap.to('.parallax-col', {
        y: -100,
        z: 50,
        rotateY: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="min-h-screen grid grid-cols-12 items-center px-12 py-32 bg-[#050505] text-white border-t border-zinc-900"
      style={{ perspective: '2000px' }}
    >
      <div ref={textRef} className="parallax-col col-span-12 lg:col-span-3 space-y-12" style={{ transformStyle: 'preserve-3d' }}>
        <div className="about-reveal space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">Biography</h3>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Senior Creative Developer specializing in high-performance digital experiences. Crafting the future of the web through 3D motion and cinematic interaction design.
          </p>
        </div>
        
        <div className="about-reveal space-y-4">
          <h3 className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">Location</h3>
          <div className="font-mono text-xs text-zinc-500">
            <p>52.5200° N</p>
            <p>13.4050° E — BERLIN</p>
          </div>
        </div>
      </div>

      <div className="parallax-col col-span-12 lg:col-span-8 lg:col-start-5 mt-20 lg:mt-0" style={{ transformStyle: 'preserve-3d' }}>
        <p className="about-reveal text-4xl sm:text-6xl font-display font-medium leading-[1.1] tracking-tight mb-12">
          We believe in the power of <span className="italic">fluid motion</span> and <span className="font-bold border-b-2 border-accent pb-1">intentional design</span>.
        </p>
      </div>
    </section>
  );
}
