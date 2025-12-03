import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Terminal, User } from 'lucide-react';
import { getChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hi! I'm Zach's AI assistant. Ask about my full-stack projects, React/Node/Supabase stack, or experience!",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e?: React.FormEvent, overrideText?: string) => {
    if (e) e.preventDefault();
    const textToSend = overrideText || input;
    
    if (!textToSend.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: textToSend,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const responseText = await getChatResponse(history, userMessage.text);
      
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText || "I couldn't generate a response.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Chat error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestion = (text: string) => {
    handleSubmit(undefined, text);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-zinc-950 border border-zinc-800 w-[90vw] sm:w-[380px] h-[500px] rounded-lg flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-bottom-5 fade-in duration-200 mb-4">
          
          {/* Header */}
          <div className="bg-zinc-900 px-4 py-3 border-b border-zinc-800 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-semibold text-white">Assistant</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-zinc-500 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`flex items-center gap-2 mb-1 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider">{msg.role === 'model' ? 'AI System' : 'You'}</span>
                </div>
                <div className={`max-w-[85%] p-3 rounded-md text-sm leading-relaxed ${
                  msg.role === 'model' 
                    ? 'bg-zinc-900 text-zinc-300 border border-zinc-800' 
                    : 'bg-white text-black'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {/* Loading State */}
            {isLoading && (
               <div className="flex flex-col items-start">
                 <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider">AI System</span>
                 </div>
                 <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-md flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                 </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="bg-zinc-900 border-t border-zinc-800 p-4">
             {/* Suggestions - Only show if minimal messages */}
             {messages.length < 3 && !isLoading && (
                <div className="flex gap-2 mb-3 overflow-x-auto pb-1 no-scrollbar">
                    <button 
                        onClick={() => handleSuggestion("Tell me about LogistX")}
                        className="whitespace-nowrap px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded text-xs text-zinc-300 transition-colors"
                    >
                        Tell me about LogistX
                    </button>
                    <button 
                        onClick={() => handleSuggestion("What are your main skills?")}
                        className="whitespace-nowrap px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded text-xs text-zinc-300 transition-colors"
                    >
                        What are your skills?
                    </button>
                </div>
             )}

            <form onSubmit={(e) => handleSubmit(e)} className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command or question..."
                className="w-full bg-black border border-zinc-700 rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors placeholder:text-zinc-600"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isLoading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-zinc-400 hover:text-white disabled:opacity-50 transition-colors"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center justify-center w-12 h-12 rounded bg-white text-black shadow-lg hover:bg-zinc-200 transition-all active:scale-95"
      >
        {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
      </button>
    </div>
  );
};

export default ChatAssistant;