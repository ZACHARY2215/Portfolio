import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
                <h3 className="text-lg font-bold text-white">Zachary Bautista</h3>
                <p className="text-zinc-500 text-sm mt-1">Full-Stack Engineer based in Philippines</p>
            </div>

            <div className="flex gap-4">
                <a 
                    href="https://github.com/ZACHARY2215" 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
                >
                    <Github size={18} />
                </a>
                <a 
                    href="https://www.linkedin.com/in/zachary-ian-bautista-441b26294" 
                    target="_blank" 
                    rel="noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
                >
                    <Linkedin size={18} />
                </a>
                <a 
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=zacharyianbautista@gmail.com" 
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors"
                >
                    <Mail size={18} />
                </a>
            </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600">
            <p>© {new Date().getFullYear()} Zachary Ian P. Bautista.</p>
            <p>Built with React, Tailwind, and Gemini AI.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;