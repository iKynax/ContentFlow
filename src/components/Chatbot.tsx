import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Command, Loader2 } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'System initialized. How can I assist you with ContentFlow OS today?' }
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      // NOTE: Using full-stack custom API route or client side. We will call the API route to hide key.
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, history: messages })
      });

      if (!response.ok) throw new Error('API Error');
      const data = await response.json();
      
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: '[ERR] Failed to connect to neural net. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-[360px] h-[500px] bg-bg-elevated/95 backdrop-blur-md border border-border-default shadow-2xl z-50 flex flex-col font-mono text-sm overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border-default bg-bg-primary/50 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 blur-3xl pointer-events-none" />
               <div className="flex items-center gap-3 relative z-10">
                 <div className="w-8 h-8 flex items-center justify-center bg-bg-secondary border border-border-accent">
                   <Command size={16} className="text-accent-primary" />
                 </div>
                 <div>
                   <h3 className="font-bold text-text-primary tracking-widest uppercase text-xs">Operator AI</h3>
                   <div className="flex items-center gap-2">
                     <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary animate-pulse" />
                     <span className="text-[10px] text-accent-secondary">Online</span>
                   </div>
                 </div>
               </div>
               <button 
                 onClick={() => setIsOpen(false)}
                 className="text-text-muted hover:text-white transition-colors relative z-10"
               >
                 <X size={20} />
               </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-3 text-xs leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-border-default text-text-primary border border-border-accent' 
                      : 'bg-bg-secondary text-text-secondary border border-border-default'
                  }`}>
                    {msg.role === 'assistant' && (
                      <span className="text-accent-primary mr-2 block mb-1 text-[10px]">{'// OP_REPLY'}</span>
                    )}
                    {msg.content}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-bg-secondary p-3 border border-border-default flex items-center gap-2 text-text-muted text-xs">
                    <Loader2 size={12} className="animate-spin text-accent-primary" />
                    <span>Processing...</span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-border-default bg-bg-primary/50 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Initialize query..."
                className="flex-1 bg-bg-secondary border border-border-accent px-3 py-2 text-xs text-text-primary focus:outline-none focus:border-accent-primary transition-colors placeholder:text-text-muted"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="w-10 h-10 flex items-center justify-center bg-bg-secondary border border-border-accent text-accent-primary hover:bg-accent-primary hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-bg-elevated border border-border-default shadow-2xl flex items-center justify-center z-50 overflow-hidden group"
      >
        <div className="absolute inset-0 bg-accent-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        {isOpen ? (
          <X size={24} className="text-text-primary relative z-10" />
        ) : (
          <MessageSquare size={24} className="text-accent-primary relative z-10 group-hover:drop-shadow-[0_0_8px_rgba(124,92,252,0.8)] transition-all" />
        )}
      </motion.button>
    </>
  );
}
