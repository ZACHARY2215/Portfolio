import React from 'react';
import { Database, Server, Layout, Terminal, Globe, Shield, Cpu, Code } from 'lucide-react';

const TechStack: React.FC = () => {
  const stack = [
    {
      category: "Frontend Architecture",
      icon: <Layout className="text-white" size={20} />,
      items: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"]
    },
    {
      category: "Backend & API",
      icon: <Server className="text-white" size={20} />,
      items: ["Node.js", "Express", "RESTful Design", "Middleware", "JWT Auth"]
    },
    {
      category: "Data & Infrastructure",
      icon: <Database className="text-white" size={20} />,
      items: ["Supabase", "PostgreSQL", "Row Level Security", "Vercel", "Git/GitHub"]
    },
    {
      category: "Development Tools",
      icon: <Terminal className="text-white" size={20} />,
      items: ["VS Code", "Postman", "npm/yarn", "ESLint", "Prettier"]
    }
  ];

  return (
    <section id="stack" className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
            Technical Specification
          </h2>
          <div className="h-1 w-24 bg-white mb-6"></div>
          <p className="text-zinc-400 max-w-2xl text-lg">
            I leverage a modern, type-safe stack to build applications that are secure by default and performant by design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-800 border border-zinc-800">
          {stack.map((group, index) => (
            <div key={index} className="bg-black p-8 md:p-12 hover:bg-zinc-950 transition-colors">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-10 h-10 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                    {group.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{group.category}</h3>
              </div>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-zinc-400">
                        <div className="w-1.5 h-1.5 bg-zinc-600 rounded-sm"></div>
                        <span className="text-sm font-medium">{item}</span>
                    </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Metric Strip */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 border border-zinc-800 rounded bg-zinc-950">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Uptime Goal</div>
                <div className="text-xl font-mono text-white">99.9%</div>
            </div>
            <div className="p-4 border border-zinc-800 rounded bg-zinc-950">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Primary DB</div>
                <div className="text-xl font-mono text-white">PostgreSQL</div>
            </div>
            <div className="p-4 border border-zinc-800 rounded bg-zinc-950">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Framework</div>
                <div className="text-xl font-mono text-white">React 18</div>
            </div>
            <div className="p-4 border border-zinc-800 rounded bg-zinc-950">
                <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Deployment</div>
                <div className="text-xl font-mono text-white">Edge</div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default TechStack;