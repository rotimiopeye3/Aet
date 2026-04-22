import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/src/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: '01',
    title: 'LUMINA',
    category: 'Digital Agency / Web Design',
    color: '#3490dc',
    image: 'https://picsum.photos/seed/lumina/1200/800',
  },
  {
    id: '02',
    title: 'NEBULA',
    category: 'Space Exploration / UI/UX',
    color: '#9561e2',
    image: 'https://picsum.photos/seed/nebula/1200/800',
  },
  {
    id: '03',
    title: 'AETHER',
    category: 'Motion Graphics / 3D',
    color: '#f6993f',
    image: 'https://picsum.photos/seed/aether/1200/800',
  },
  {
    id: '04',
    title: 'PRISM',
    category: 'Branding / Identity',
    color: '#38c172',
    image: 'https://picsum.photos/seed/prism/1200/800',
  },
];

export default function Projects() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!triggerRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Main Horizontal Scroll
      gsap.fromTo(
        sectionRef.current,
        { translateX: 0 },
        {
          translateX: `-${(PROJECTS.length - 1) * 100}vw`,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerRef.current,
            start: 'top top',
            end: `+=${PROJECTS.length * 1000}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        }
      );

      // Camera Movement / Card Scaling Parallax
      const projectSections = gsap.utils.toArray('.project-section');
      projectSections.forEach((section: any) => {
        const card = section.querySelector('.project-card');
        const img = section.querySelector('.project-img');

        gsap.fromTo(card,
          { 
            scale: 0.8,
            rotateY: -20,
            z: -500,
            opacity: 0.5 
          },
          {
            scale: 1,
            rotateY: 10,
            z: 0,
            opacity: 1,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: section,
              containerAnimation: sectionRef.current ? undefined : undefined, // This is tricky for horizontal
              start: 'left center+=25%',
              end: 'right center-=25%',
              scrub: true,
              // Since it's inside a pinned section, we need to handle it differently
              // Actually GSAP supports containerAnimation for horizontal scrolls!
            }
          }
        );

        // Image Parallax
        gsap.to(img, {
          xPercent: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            scrub: true,
          }
        });
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="projects" className="overflow-hidden">
      <div ref={triggerRef} className="relative">
        <div 
          ref={sectionRef} 
          className={cn(
            "flex flex-row h-screen items-center relative",
            "w-[400vw]"
          )}
        >
          {PROJECTS.map((project, i) => (
            <section 
              key={project.id} 
              className="project-section w-screen h-screen flex items-center justify-center relative px-12 overflow-hidden"
              style={{ backgroundColor: '#050505', perspective: '2000px' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-display font-black text-white/2 pointer-events-none uppercase italic">
                {project.id}
              </div>

              <div className="project-card group relative w-full h-[65vh] max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-zinc-900 bg-zinc-950 transition-all duration-700 hover:border-accent/30"
                   style={{ transformStyle: 'preserve-3d' }}>
                
                {/* Mock Image Background with Grid */}
                <div className="absolute inset-0 bg-zinc-900">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="project-img w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                  />
                  <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                </div>

                {/* Card Content */}
                <div className="absolute inset-0 p-12 flex flex-col justify-between z-10">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono py-1 px-3 border border-white/20 rounded-md backdrop-blur-sm text-zinc-300">
                      PROJECT {project.id}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold">
                      {project.category.split(' / ')[0]}
                    </span>
                  </div>
                  
                  <div className="max-w-md">
                    <h2 className="text-6xl sm:text-7xl font-display font-bold text-white mb-4 leading-tight tracking-[0.05em] uppercase">
                      {project.title.split(' ').map((word, idx) => (
                        <span key={idx} className="block">{word}</span>
                      ))}
                    </h2>
                    <p className="text-zinc-400 text-sm font-sans max-w-xs leading-relaxed mb-8">
                      An immersive high-performance journey through digital geometry and light.
                    </p>
                    
                    <button className="flex items-center gap-3 text-white group/btn">
                      <div className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center group-hover/btn:bg-white group-hover/btn:text-black transition-all">
                        <ExternalLink size={14} />
                      </div>
                      <span className="text-[9px] font-mono uppercase tracking-widest">Case Study</span>
                    </button>
                  </div>
                </div>

                {/* Glow Effect */}
                <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-accent rounded-full blur-[120px] opacity-10 group-hover:opacity-20 transition-opacity duration-700" />
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
