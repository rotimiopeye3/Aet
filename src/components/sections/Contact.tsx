import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <section id="contact" className="py-32 px-12 bg-white text-black min-h-screen flex flex-col justify-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-12 gap-12 lg:gap-24 relative z-10">
        <div className="col-span-12 lg:col-span-6">
          <h2 className="text-[10px] font-mono uppercase tracking-[0.5em] text-zinc-400 mb-8 font-bold">03 / Connection</h2>
          <h3 className="text-6xl sm:text-8xl font-display font-black leading-[0.8] tracking-tighter uppercase mb-20">
            LET'S <br /> BUILD <br /> <span className="italic text-transparent text-outline" style={{ WebkitTextStroke: '1px black' }}>THE FUTURE.</span>
          </h3>
          
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">Social Synergy</h4>
            <div className="flex gap-4">
              {[Github, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <MagneticButton key={i}>
                  <div className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-black hover:text-white transition-all transform hover:scale-110">
                    <Icon size={18} />
                  </div>
                </MagneticButton>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <div className="bg-zinc-50 p-12 sm:p-20 rounded-3xl border border-zinc-100 shadow-sm">
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-4">
                <label className="text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-400 font-bold">Identity</label>
                <input 
                  type="text" 
                  placeholder="NAME / BRAND"
                  className="w-full bg-transparent border-b border-zinc-200 py-4 outline-none focus:border-black transition-colors font-display text-2xl placeholder:text-zinc-200 uppercase"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="space-y-4">
                <label className="text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-400 font-bold">Electronic Mail</label>
                <input 
                  type="email" 
                  placeholder="CONTACT@DOMAIN.COM"
                  className="w-full bg-transparent border-b border-zinc-200 py-4 outline-none focus:border-black transition-colors font-display text-2xl placeholder:text-zinc-200 uppercase"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="space-y-4">
                <label className="text-[9px] font-mono uppercase tracking-[0.3em] text-zinc-400 font-bold">Perspective</label>
                <textarea 
                  placeholder="YOUR VISIONARY IDEA..."
                  rows={3}
                  className="w-full bg-transparent border-b border-zinc-200 py-4 outline-none focus:border-black transition-colors font-display text-2xl placeholder:text-zinc-200 resize-none uppercase"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button 
                className="w-full h-20 bg-black text-white rounded-xl flex items-center justify-center gap-4 group overflow-hidden relative transition-transform active:scale-95"
              >
                <span className="text-[10px] font-mono uppercase tracking-[0.4em] z-10 transition-transform group-hover:-translate-y-10 font-bold">Confirm Transmission</span>
                <span className="text-[10px] font-mono uppercase tracking-[0.4em] absolute translate-y-10 group-hover:translate-y-0 transition-transform font-bold">Confirm Transmission</span>
                <Send size={16} className="z-10" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Element */}
      <div className="mt-32 max-w-7xl mx-auto w-full pt-16 border-t border-zinc-100 flex flex-col sm:flex-row justify-between items-end gap-12 text-zinc-500">
        <div className="flex gap-16">
          <div className="space-y-2">
            <p className="text-[9px] uppercase tracking-widest font-bold">Core Stack</p>
            <p className="text-[11px] font-mono text-black font-semibold">TS / NEXT / THREE / GSAP</p>
          </div>
          <div className="space-y-2">
            <p className="text-[9px] uppercase tracking-widest font-bold">Status</p>
            <p className="text-[11px] font-mono text-black font-semibold">ACTIVE OPS / 2026</p>
          </div>
        </div>
        
        <div className="text-right space-y-2">
          <p className="text-[9px] uppercase tracking-widest font-bold text-zinc-400">Global Registry</p>
          <p className="text-xl font-mono text-black tracking-tighter">© AETHER.STUDIO</p>
        </div>
      </div>
    </section>
  );
}
