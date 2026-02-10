
import React from 'react';
import { LYRICS, SONG_TITLE } from '../constants';

export const LyricsSection: React.FC = () => {
  return (
    <section id="lyrics" className="mt-24 lg:mt-32 max-w-4xl mx-auto px-4 pb-20 scroll-mt-24">
      <div className="flex flex-col items-center mb-16">
        <div className="h-px w-24 bg-red-600 mb-6"></div>
        <h2 className="font-oswald text-4xl lg:text-5xl uppercase tracking-tighter text-center">
          {SONG_TITLE}
        </h2>
        <p className="text-zinc-500 text-xs font-bold tracking-[0.4em] uppercase mt-2">Lyrics</p>
      </div>

      <div className="relative overflow-hidden bg-zinc-950/40 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-20 border border-zinc-800/50 shadow-2xl shadow-red-900/5">
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-900/5 blur-[60px] rounded-full"></div>
        
        <div className="relative z-10 space-y-16">
          {LYRICS.map((section, idx) => {
            const isChorus = section.type === 'chorus';
            const isBridge = section.type === 'bridge';
            const isPreChorus = section.type === 'pre-chorus';
            
            return (
              <div 
                key={idx} 
                className={`
                  group transition-all duration-500 
                  ${isChorus 
                    ? 'relative -mx-4 md:-mx-8 px-4 md:px-8 py-8 bg-red-950/10 rounded-2xl border-l-4 border-red-600 shadow-[inset_10px_0_20px_-10px_rgba(220,38,38,0.1)]' 
                    : 'hover:translate-x-1'
                  }
                `}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className={`text-[10px] font-black uppercase tracking-[0.4em] ${isChorus ? 'text-red-500' : 'text-red-600/80'}`}>
                    {section.type}
                  </span>
                  <div className={`h-px flex-1 ${isChorus ? 'bg-gradient-to-r from-red-600/40 to-transparent' : 'bg-gradient-to-r from-red-900/20 to-transparent'}`}></div>
                </div>
                
                <div className={`${isChorus ? 'space-y-5' : 'space-y-3'}`}>
                  {section.lines.map((line, lIdx) => {
                    const isTitleLine = isChorus && line.toLowerCase().includes("these days are evil");
                    
                    return (
                      <p 
                        key={lIdx} 
                        className={`
                          text-lg md:text-2xl leading-relaxed tracking-wide transition-all duration-500
                          ${isChorus 
                            ? isTitleLine
                              ? 'text-red-600 font-black uppercase italic drop-shadow-[0_0_20px_rgba(220,38,38,0.5)] scale-105 origin-left'
                              : 'text-white font-black italic drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                            : isPreChorus
                              ? 'text-zinc-300 font-medium'
                              : isBridge
                                ? 'text-zinc-200 font-medium italic'
                                : 'text-zinc-400 font-light group-hover:text-zinc-200'
                          }
                        `}
                      >
                        {line}
                      </p>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Attribution Credits */}
        <div className="relative z-10 mt-24 pt-12 border-t border-zinc-800/50">
          <div className="flex flex-col items-center gap-4">
            <MusicIcon className="w-5 h-5 text-zinc-700 mb-2" />
            <p className="text-zinc-500 text-[11px] md:text-sm font-medium tracking-[0.15em] uppercase leading-loose text-center italic max-w-3xl">
              Words and Music by Rowe/Perrenot<br />
              Produced by Jamey Perrenot. Mixed by Jamey Perrenot/Mark Lonsway. Mastered by Brad Blackwood (Euphonics)<br />
              <span className="text-zinc-600 not-italic font-bold">
                KALAMITY KILLS MUSIC (BMI) &bull; Jamey Perrenot Music (ASCAP)
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper component for the icon in the footer of lyrics
const MusicIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 18V5l12-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="18" cy="16" r="3" />
  </svg>
);
