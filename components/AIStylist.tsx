
import React, { useState, useRef, useEffect } from 'react';
import { StylistMessage } from '../types';
import { getStylingAdvice, generateOutfitInspiration } from '../services/geminiService';

const AIStylist: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<StylistMessage[]>([
    { role: 'model', text: "Hello! I'm your BS32 Personal Stylist. Tell me what event you're attending or what vibe you're going for, and I'll create a look for you." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const advice = await getStylingAdvice(userMsg);
      const imageUrl = await generateOutfitInspiration(userMsg);
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: advice || "I'm having trouble thinking of a look right now, but try asking about a specific occasion!", 
        image: imageUrl || undefined
      }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm feeling a bit out of style today. Try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110 z-40"
      >
        <i className="fa-solid fa-wand-magic-sparkles text-2xl"></i>
      </button>

      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 w-full md:w-[400px] bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 border-b flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <i className="fa-solid fa-sparkles"></i>
            </div>
            <div>
              <h2 className="font-bold">AI Stylist</h2>
              <p className="text-[10px] text-blue-300 uppercase tracking-widest font-black">Personalized Trends</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="hover:text-blue-400 transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl p-4 ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                <p className="text-sm whitespace-pre-wrap">{m.text}</p>
                {m.image && (
                  <div className="mt-4 rounded-lg overflow-hidden border border-slate-200">
                    <img src={m.image} alt="Stylist Inspiration" className="w-full h-auto" />
                    <p className="p-2 text-[10px] font-bold text-center bg-white text-slate-500 uppercase">AI Generated Inspiration</p>
                  </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-100 rounded-2xl p-4 flex gap-2">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></span>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t bg-slate-50">
          <div className="relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="e.g. Outfit for a rainy city walk..."
              className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
              onClick={handleSend}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
            >
              <i className="fa-solid fa-paper-plane text-xs"></i>
            </button>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 text-center">Powered by Gemini AI for BS32 STORE</p>
        </div>
      </div>
    </>
  );
};

export default AIStylist;
