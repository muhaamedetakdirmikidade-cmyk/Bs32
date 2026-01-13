
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[90vh] min-h-[600px] w-full overflow-hidden flex items-center bg-slate-900">
      <img 
        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000" 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
        alt="Hero Background"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-transparent to-transparent"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold tracking-widest uppercase mb-4 rounded">
            New Collection 2024
          </span>
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
            Redefining <br />
            <span className="text-blue-400">Modern Elegance</span>
          </h1>
          <p className="text-slate-200 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
            Discover a curated collection that blends classic silhouettes with contemporary boldness. 
            Crafted for those who command attention.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#men" className="px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-100 transition-all flex items-center gap-2">
              Shop Men <i className="fa-solid fa-arrow-right text-xs"></i>
            </a>
            <a href="#women" className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-all">
              Shop Women
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 text-white/50 animate-bounce">
        <i className="fa-solid fa-chevron-down"></i>
      </div>
    </div>
  );
};

export default Hero;
