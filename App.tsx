import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import ChatAssistant from './components/ChatAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="min-h-screen bg-background text-white font-sans selection:bg-zinc-800 selection:text-white">
      <Navbar />
      
      <div className="flex flex-col w-full">
        <Hero />
        <Projects />
        <TechStack />
      </div>

      <Footer />
      <ChatAssistant />
    </main>
  );
};

export default App;