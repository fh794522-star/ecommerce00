"use client";
import React, { useState } from 'react';

const PsychologyFullProject = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans selection:bg-yellow-500 selection:text-black">
      
      {/* --- STICKY NAVBAR --- */}
      <nav className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-pink-500/30 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="text-2xl font-black tracking-tighter italic">
            <span className="text-pink-500">PSYCH</span>
            <span className="text-yellow-400">HUB</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 font-medium">
            <a href="#home" className="hover:text-pink-500 transition-colors">Home</a>
            <a href="#about" className="hover:text-red-500 transition-colors">About Mind</a>
            <a href="#therapy" className="hover:text-yellow-400 transition-colors">Therapy</a>
            <a href="#stats" className="hover:text-pink-500 transition-colors">Insights</a>
            <a href="#contact" className="px-4 py-2 bg-linear-to-r from-pink-600 to-red-600 rounded-full hover:scale-105 transition-transform">Get Started</a>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-yellow-400">
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#1e293b] p-6 space-y-4 border-b border-yellow-500">
            <a href="#home" className="block text-pink-400">Home</a>
            <a href="#about" className="block text-red-400">About Mind</a>
            <a href="#therapy" className="block text-yellow-400">Therapy</a>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute w-96 h-96 bg-pink-600/20 blur-[120px] rounded-full -top-10 -left-10"></div>
        <div className="absolute w-96 h-96 bg-yellow-600/10 blur-[120px] rounded-full bottom-0 right-0"></div>
        
        <div className="text-center z-10 px-4">
          <h2 className="text-pink-500 font-bold tracking-[0.3em] mb-4 uppercase">Human Consciousness Project</h2>
          <h1 className="text-6xl md:text-8xl font-black leading-tight mb-6 bg-clip-text text-transparent bg-linear-to-b from-white via-red-200 to-red-500">
            Decode Your <br /> <span className="text-yellow-400 underline decoration-pink-600">Inner World</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-8">
            Explore the deep neural pathways of emotions and behavior. Our project combines 
            modern cognitive science with aesthetic visual psychology.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-red-600 hover:bg-pink-600 px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-red-900/40">Explore Research</button>
            <button className="border-2 border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black px-8 py-4 rounded-xl font-bold transition-all">View Analytics</button>
          </div>
        </div>
      </section>

      {/* --- PSYCHOLOGY INSIGHTS SECTION --- */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-pink-600 via-red-500 to-yellow-400 rounded-2xl blur opacity-25 group-hover:opacity-100 transition duration-1000"></div>
            <div className="relative bg-[#1e293b] p-8 rounded-2xl border border-white/10">
              <h3 className="text-3xl font-bold text-pink-500 mb-4">What is Color Psychology?</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                In this project, we use specific wavelengths to trigger neural responses:
              </p>
              <ul className="space-y-4">
                <li className="flex items-center space-x-3">
                  <span className="w-4 h-4 bg-pink-500 rounded-full shadow-[0_0_10px_pink]"></span>
                  <span><strong className="text-pink-400">Pink:</strong> Reduces aggression and promotes empathy.</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-4 h-4 bg-red-600 rounded-full shadow-[0_0_10px_red]"></span>
                  <span><strong className="text-red-500">Red:</strong> Increases heart rate and stimulates focus.</span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-4 h-4 bg-yellow-400 rounded-full shadow-[0_0_10px_yellow]"></span>
                  <span><strong className="text-yellow-400">Yellow:</strong> Boosts serotonin and mental clarity.</span>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">Cognitive Behavioral <span className="text-red-500">Framework</span></h2>
            <p className="text-gray-400 mb-6">
              Our research focuses on how the environment shapes our subconscious. By understanding 
              the "Triad of Emotion", we can reprogram habits and improve mental resilience. 
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-lg border-l-4 border-yellow-500">
                <p className="text-2xl font-bold text-yellow-400">45%</p>
                <p className="text-xs uppercase text-gray-500">Memory Retention</p>
              </div>
              <div className="p-4 bg-white/5 rounded-lg border-l-4 border-pink-500">
                <p className="text-2xl font-bold text-pink-500">80k+</p>
                <p className="text-xs uppercase text-gray-500">Daily Thoughts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES / THERAPY CARDS --- */}
      <section id="therapy" className="py-20 bg-[#0a0f1d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-2 italic">THERAPEUTIC MODELS</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Neurofeedback", color: "pink", icon: "🧬" },
              { title: "Deep Analysis", color: "red", icon: "🔍" },
              { title: "Mood Tracking", color: "yellow", icon: "📈" }
            ].map((item, idx) => (
              <div key={idx} className={`p-8 rounded-3xl border border-white/5 hover:border-${item.color}-500 transition-all cursor-pointer group`}>
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform">{item.icon}</div>
                <h3 className={`text-xl font-bold mb-3 uppercase tracking-wider text-${item.color}-400`}>{item.title}</h3>
                <p className="text-gray-500 text-sm">Comprehensive psychological monitoring using AI-driven behavioral patterns and data visualization.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- DATA VISUALIZATION SECTION --- */}
      <section id="stats" className="py-20 px-6 max-w-5xl mx-auto">
        <div className="bg-linear-to-r from-pink-900/20 via-slate-800 to-yellow-900/20 rounded-[3rem] p-12 border border-white/10 overflow-hidden relative">
          <h2 className="text-3xl font-bold mb-10 text-center uppercase tracking-widest">Mental Health Index</h2>
          
          {/* Mock Chart Layout */}
          <div className="flex items-end justify-between h-64 gap-2 border-b border-white/20 pb-2">
            {[60, 80, 45, 90, 70, 55, 85].map((h, i) => (
              <div 
                key={i} 
                style={{ height: `${h}%` }} 
                className={`w-full rounded-t-lg transition-all duration-1000 hover:brightness-125
                  ${i % 3 === 0 ? 'bg-pink-600 shadow-[0_0_15px_pink]' : 
                    i % 3 === 1 ? 'bg-red-600 shadow-[0_0_15px_red]' : 
                    'bg-yellow-500 shadow-[0_0_15px_yellow]'}`}
              ></div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500 italic">"Visualizing data makes the subconscious conscious." - Dr. Nazia</p>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer id="contact" className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
             <div className="text-2xl font-black italic mb-2">
                <span className="text-pink-500">PSYCH</span><span className="text-yellow-400">HUB</span>
             </div>
             <p className="text-gray-500 text-sm italic">Designing the future of mental well-being.</p>
          </div>
          
          <div className="flex gap-6">
            <button className="w-10 h-10 rounded-full bg-pink-600/20 flex items-center justify-center hover:bg-pink-600 transition-colors">f</button>
            <button className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center hover:bg-red-600 transition-colors">t</button>
            <button className="w-10 h-10 rounded-full bg-yellow-600/20 flex items-center justify-center hover:bg-yellow-500 transition-colors text-black font-bold">in</button>
          </div>

          <p className="text-gray-600 text-xs">© 2026 PSYCHOLOGY DESIGN LAB</p>
        </div>
      </footer>
    </div>
  );
};

export default PsychologyFullProject;