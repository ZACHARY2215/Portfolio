import React from 'react';
import { ExternalLink, Github, Layers, Box } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'LogistX',
    description: 'Inventory management system designed to streamline product tracking and reduce manual workflows.',
    tech: ['React', 'Node.js', 'Express', 'Supabase'],
    liveLink: 'https://logistx.vercel.app',
    githubLink: 'https://github.com/ZACHARY2215/logistx-inventory-hub.git',
    stats: [
        { label: 'Latency', value: '45ms' },
        { label: 'Query', value: 'Postgres' },
        { label: 'Security', value: 'RLS' },
        { label: 'Uptime', value: '99.9%' },
    ]
  },
  {
    id: '2',
    title: 'Zoomiess',
    description: 'Flashcard-based study tool built for fast memorization and simple note retention.',
    tech: ['React', 'Node.js', 'Supabase', 'Vite'],
    liveLink: 'https://zoomiess.vercel.app',
    githubLink: 'https://github.com/ZACHARY2215/brainy-flash.git',
    stats: [
        { label: 'Speed', value: 'Instant' },
        { label: 'Storage', value: 'Supabase' },
        { label: 'Auth', value: 'OAuth' },
        { label: 'UI', value: 'Minimal' },
    ]
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-black border-b border-zinc-800">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
              Deployed Solutions
            </h2>
            <div className="h-1 w-24 bg-white mb-6"></div>
            <p className="text-zinc-400 max-w-2xl text-lg">
              Full-stack applications engineered for reliability, scalability, and user experience.
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-zinc-500 text-sm font-mono uppercase tracking-wider">
             <Layers size={14} />
             <span>Active Deployments: {projects.length}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="group relative bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-600 transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                
                {/* Project Info - Left Side */}
                <div className="lg:col-span-5 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-800">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-zinc-900 rounded border border-zinc-800 text-white">
                            <Box size={20} />
                        </div>
                        <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                    </div>
                    <p className="text-zinc-400 mb-8 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((t) => (
                        <span key={t} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-md text-xs font-medium text-zinc-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <a 
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 py-3 bg-white text-black font-semibold rounded text-center hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
                    >
                      Launch App <ExternalLink size={16} />
                    </a>
                    <a 
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-3 bg-zinc-900 border border-zinc-800 text-white rounded hover:bg-zinc-800 transition-colors"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>

                {/* Project Stats/Visual - Right Side */}
                <div className="lg:col-span-7 bg-black p-8 relative overflow-hidden group-hover:bg-zinc-900/20 transition-colors">
                    {/* Abstract Grid visual */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
                    
                    <div className="relative z-10 h-full flex flex-col justify-center">
                        <div className="grid grid-cols-2 gap-4">
                            {project.stats?.map((stat, i) => (
                                <div key={i} className="bg-zinc-950/50 border border-zinc-800/50 p-4 rounded backdrop-blur-sm">
                                    <div className="text-zinc-500 text-xs uppercase tracking-wider mb-1">{stat.label}</div>
                                    <div className="text-xl font-mono text-white">{stat.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;