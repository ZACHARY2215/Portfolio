import React, { useEffect, useState } from 'react';
import { ChevronRight, ArrowRight, Activity, Database, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      const navHeight = 80;
      const elementPosition = projectsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-12 md:pt-48 md:pb-24 overflow-hidden min-h-[95vh] flex flex-col items-center justify-center bg-black border-b border-zinc-800">
      
      {/* Dynamic Background Grid (Parallax) */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{ 
          transform: `translateY(${scrollY * 0.2}px)`,
          backgroundImage: `
            linear-gradient(to right, #333 1px, transparent 1px),
            linear-gradient(to bottom, #333 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}
      />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center">
        
        {/* Intro Badge */}
        <div 
            className="animate-slide-up opacity-0" 
            style={{ animationDelay: '0.1s' }}
        >
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-8 hover:bg-zinc-900 transition-colors cursor-default">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                <span className="text-xs font-mono text-zinc-300 tracking-wide uppercase">Open to Opportunities</span>
            </div>
        </div>

        {/* Headline */}
        <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-center text-white mb-6 tracking-tight leading-[1.1] animate-slide-up opacity-0"
            style={{ animationDelay: '0.2s' }}
        >
          Scale your business <br />
          <span className="text-zinc-600">with robust logic.</span>
        </h1>

        <p 
            className="text-lg md:text-xl text-zinc-400 text-center max-w-2xl mb-10 leading-relaxed animate-slide-up opacity-0"
            style={{ animationDelay: '0.3s' }}
        >
          I architect full-stack solutions that transform manual workflows into automated, revenue-generating assets.
        </p>

        {/* Buttons */}
        <div 
            className="flex flex-col sm:flex-row gap-4 w-full justify-center mb-24 animate-slide-up opacity-0"
            style={{ animationDelay: '0.4s' }}
        >
            <button 
              onClick={scrollToProjects}
              className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-all active:scale-95 flex items-center justify-center gap-2 min-w-[160px]"
            >
              Explore Projects
            </button>
            <a 
              href="https://github.com/ZACHARY2215" 
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 bg-zinc-900 border border-zinc-800 text-white rounded-full font-semibold hover:bg-zinc-800 hover:border-zinc-700 transition-all flex items-center justify-center gap-2 min-w-[160px]"
            >
              GitHub <ChevronRight size={16} />
            </a>
        </div>

        {/* Parallax Dashboard Visual */}
        <div 
            className="w-full max-w-5xl animate-slide-up opacity-0 relative"
            style={{ animationDelay: '0.6s' }}
        >
            {/* Main Window */}
            <div 
                className="bg-black border border-zinc-800 rounded-xl overflow-hidden shadow-2xl"
                style={{
                    transform: `perspective(1000px) rotateX(${scrollY * 0.02}deg)`,
                    transition: 'transform 0.1s ease-out'
                }}
            >
                {/* Window Header */}
                <div className="h-12 bg-zinc-900 border-b border-zinc-800 flex items-center px-4 gap-4">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                        <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                        <div className="w-3 h-3 rounded-full bg-zinc-700"></div>
                    </div>
                    <div className="flex-1 text-center text-xs font-mono text-zinc-500">
                        system_monitor.tsx
                    </div>
                    <div className="w-16"></div>
                </div>

                {/* Dashboard Content */}
                <div className="p-8 bg-black grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Widget 1 */}
                    <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-lg flex flex-col justify-between h-40">
                        <div className="flex justify-between items-start">
                            <span className="text-zinc-500 text-xs uppercase tracking-wider font-semibold">API Latency</span>
                            <Zap size={16} className="text-white" />
                        </div>
                        <div>
                            <span className="text-3xl font-mono font-bold text-white">24ms</span>
                            <div className="w-full bg-zinc-900 h-1 mt-3 rounded-full overflow-hidden">
                                <div className="bg-white h-full w-[85%]"></div>
                            </div>
                        </div>
                    </div>

                    {/* Widget 2 */}
                    <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-lg flex flex-col justify-between h-40">
                         <div className="flex justify-between items-start">
                            <span className="text-zinc-500 text-xs uppercase tracking-wider font-semibold">Database Ops</span>
                            <Database size={16} className="text-white" />
                        </div>
                        <div>
                             <div className="flex gap-1 mb-2">
                                <div className="h-8 w-2 bg-zinc-800 rounded-sm animate-pulse" style={{animationDelay: '0ms'}}></div>
                                <div className="h-12 w-2 bg-white rounded-sm"></div>
                                <div className="h-6 w-2 bg-zinc-800 rounded-sm animate-pulse" style={{animationDelay: '100ms'}}></div>
                                <div className="h-10 w-2 bg-white rounded-sm"></div>
                                <div className="h-5 w-2 bg-zinc-800 rounded-sm"></div>
                                <div className="h-14 w-2 bg-white rounded-sm"></div>
                                <div className="h-8 w-2 bg-zinc-800 rounded-sm"></div>
                             </div>
                             <span className="text-xs text-zinc-400 font-mono">1.2k req/sec</span>
                        </div>
                    </div>

                    {/* Widget 3 */}
                    <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-lg flex flex-col justify-between h-40">
                         <div className="flex justify-between items-start">
                            <span className="text-zinc-500 text-xs uppercase tracking-wider font-semibold">Uptime</span>
                            <Activity size={16} className="text-white" />
                        </div>
                        <div>
                            <span className="text-3xl font-mono font-bold text-white">99.99%</span>
                            <div className="flex gap-1 mt-3">
                                {[...Array(10)].map((_, i) => (
                                    <div key={i} className={`h-1.5 w-full rounded-sm ${i === 9 ? 'bg-zinc-700' : 'bg-white'}`}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decoration Elements */}
            <div 
                className="absolute -right-12 top-20 w-24 h-24 border border-zinc-800 bg-black z-[-1]" 
                style={{ transform: `translateY(${scrollY * -0.1}px)` }}
            ></div>
            <div 
                className="absolute -left-12 bottom-10 w-32 h-32 border border-zinc-800 bg-black z-[-1]"
                style={{ transform: `translateY(${scrollY * -0.15}px)` }}
            ></div>

        </div>

      </div>
    </section>
  );
};

export default Hero;