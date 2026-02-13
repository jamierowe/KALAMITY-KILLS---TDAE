import React from 'react';
import { ARTIST_NAME, SONG_TITLE, STREAMING_LINKS, VIDEOS } from './constants';
import { StreamingButton } from './components/StreamingButton';
import { ShareButton } from './components/ShareButton';
import { LyricsSection } from './components/LyricsSection';

const App: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      // Update URL hash without jumping
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 selection:bg-red-900 selection:text-white overflow-x-hidden">
      {/* Background Glow Effect */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-900/30 blur-[120px] rounded-full"></div>
      </div>

      {/* Header with Logo and Navigation */}
      <header className="relative z-20 pt-12 pb-6 flex flex-col items-center">
        <a href="https://kalamitykills.com" target="_blank" rel="noopener noreferrer" className="block w-full max-w-[280px] md:max-w-[400px] transition-transform duration-500 hover:scale-105">
          <img 
            src="https://kalamitykills.com/wp-content/uploads/2023/03/Logo-White.png" 
            alt="Kalamity Kills Logo" 
            className="w-full h-auto drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.squarespace-cdn.com/content/v1/62241518bd24b07163f54dce/141d0bdf-637e-49a5-bc05-d5aac6e5075f/logo4site.png?format=1500w';
            }}
          />
        </a>

        {/* Navigation Links */}
        <nav className="mt-8 flex items-center gap-8 md:gap-12">
          {['STREAM', 'VIDEO', 'LYRICS'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => scrollToSection(e, item.toLowerCase())}
              className="group relative text-[10px] md:text-xs font-black tracking-[0.3em] text-zinc-500 hover:text-zinc-100 transition-colors"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Album Art & Title */}
          <div className="flex flex-col items-center lg:items-start space-y-8">
            <div className="relative group w-full max-w-md cursor-pointer overflow-hidden rounded-lg">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-900/20 to-zinc-900/50 rounded-lg blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-500"></div>
              <img 
                src="https://images.squarespace-cdn.com/content/62241518bd24b07163f54dce/43dd4794-d5f3-48d2-87a2-e5dba93bb6b9/EVIL-COVER-SINGLE.png?content-type=image%2Fpng" 
                alt="Album Artwork - These Days Are Evil" 
                className="relative w-full aspect-square object-cover rounded shadow-2xl border border-zinc-800/80 shadow-red-950/20 transition-transform duration-700 group-hover:scale-105"
              />
              {/* Streaming Now Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px]">
                <span className="font-oswald text-2xl md:text-4xl text-red-600 tracking-[0.2em] uppercase drop-shadow-[0_0_15px_rgba(220,38,38,0.8)] scale-90 group-hover:scale-100 transition-transform duration-500">
                  Streaming Now
                </span>
              </div>
            </div>
            
            <div className="text-center lg:text-left space-y-2">
              <h2 className="text-zinc-500 font-bold tracking-[0.3em] text-sm uppercase">New Single Out Now</h2>
              <h1 className="font-oswald text-5xl md:text-7xl lg:text-8xl leading-tight">
                {SONG_TITLE}
              </h1>
              <p className="text-xl md:text-2xl font-light text-zinc-400 tracking-wide uppercase">
                By {ARTIST_NAME}
              </p>
            </div>
          </div>

          {/* Right Column: Links & Action */}
          <div id="stream" className="flex flex-col scroll-mt-24">
            <div className="bg-zinc-900/40 p-1 md:p-8 rounded-2xl border border-zinc-800/50 backdrop-blur-xl">
              <h3 className="text-zinc-400 text-xs font-bold tracking-[0.2em] mb-6 uppercase px-4">Stream / Purchase</h3>
              <div className="space-y-1">
                {STREAMING_LINKS.map((link) => (
                  <StreamingButton 
                    key={link.name}
                    name={link.name}
                    icon={link.icon}
                    url={link.url}
                    colorClass={link.color}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <section id="video" className="mt-12 lg:mt-24 max-w-6xl mx-auto scroll-mt-24">
          <div className="flex flex-col items-center mb-12">
            <div className="h-px w-24 bg-red-600 mb-6"></div>
            <h2 className="font-oswald text-4xl lg:text-5xl uppercase tracking-tighter text-center">
              Watch the Chaos
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
            {VIDEOS.map((video, idx) => (
              <div key={`${video.youtubeId}-${idx}`} className="group relative">
                <div className="aspect-video w-full rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-2xl">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={`https://www.youtube.com/embed/${video.youtubeId}`} 
                    title={video.title}
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="opacity-90 hover:opacity-100 transition-opacity"
                  ></iframe>
                </div>
                <h4 className="mt-4 text-sm font-bold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-200 transition-colors">
                  {video.title}
                </h4>
              </div>
            ))}
          </div>
        </section>

        {/* Lyrics Section */}
        <LyricsSection />

        {/* Footer - Reduced mt-32 to mt-12 and pt-20 to pt-10 to close space above band photo */}
        <footer className="mt-12 pb-20 border-t border-zinc-900 pt-10 text-center">
          <div className="max-w-6xl mx-auto px-4 mb-10 overflow-x-hidden flex flex-col items-center">
            
            {/* Cinematic Band Image */}
            <div className="mb-16 relative group w-full max-xl px-4">
              <div className="absolute -inset-1 bg-red-600/10 rounded-2xl blur group-hover:bg-red-600/25 transition-all duration-1000"></div>
              <div className="relative overflow-hidden rounded-2xl border border-zinc-800 shadow-2xl">
                 <img 
                  src="https://images.squarespace-cdn.com/content/62241518bd24b07163f54dce/a7dcdefe-0b06-4c86-a970-f6717238becd/10-retouched.jpeg?content-type=image%2Fjpeg" 
                  alt="Kalamity Kills Band" 
                  className="w-full aspect-[4/3] object-cover grayscale hover:grayscale-0 transition-all duration-1000 opacity-80 hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
              </div>
            </div>

            <p className="text-red-600/60 text-[10px] font-black uppercase tracking-[0.8em] mb-12">
              KALAMITY KILLS IS
            </p>
            
            {/* Personnel List */}
            <div className="flex flex-col items-center justify-center gap-12 mb-20">
              {/* Primary Duo */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24">
                <div className="flex flex-col items-center gap-1 group">
                  <span className="text-zinc-100 text-2xl md:text-3xl font-light tracking-[0.15em] uppercase group-hover:text-white transition-colors">Jamie Rowe</span>
                  <span className="text-zinc-500 text-[10px] font-bold tracking-[0.3em] uppercase">(Vocals)</span>
                </div>
                <div className="flex flex-col items-center gap-1 group">
                  <span className="text-zinc-100 text-2xl md:text-3xl font-light tracking-[0.15em] uppercase group-hover:text-white transition-colors">Jamey Perrenot</span>
                  <span className="text-zinc-500 text-[10px] font-bold tracking-[0.3em] uppercase">(Guitar)</span>
                </div>
              </div>

              {/* Secondary Grouping */}
              <div className="flex flex-col items-center w-full">
                <div className="flex items-center gap-4 w-full max-w-sm mb-10">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-zinc-800"></div>
                  <p className="text-red-600/40 text-[9px] font-black uppercase tracking-[0.6em] italic">with</p>
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-zinc-800"></div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-zinc-400 text-xl md:text-2xl font-light tracking-[0.15em] uppercase">Julia Lauren Bullock</span>
                    <span className="text-zinc-600 text-[10px] font-bold tracking-widest uppercase">(Bass/Vocals)</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-zinc-400 text-xl md:text-2xl font-light tracking-[0.15em] uppercase">Rob Bodley</span>
                    <span className="text-zinc-600 text-[10px] font-bold tracking-widest uppercase">(Drums)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Credits Section */}
            <div className="mt-12 flex flex-col items-center justify-center gap-6">
              <div className="h-px w-12 bg-zinc-800"></div>
              <div className="flex flex-col items-center gap-4 opacity-70">
                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
                  <span className="text-zinc-500 text-[9px] font-black uppercase tracking-[0.2em]">Publicity</span>
                  <span className="text-zinc-300 text-xs font-light tracking-[0.1em] uppercase">C2 Music (Curtis Dewar)</span>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
                  <span className="text-zinc-500 text-[9px] font-black uppercase tracking-[0.2em]">Radio</span>
                  <span className="text-zinc-300 text-xs font-light tracking-[0.1em] uppercase">Lucky Man Promotions (Tommy Delaney)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Share Section at the bottom */}
          <div className="flex justify-center mb-16">
            <ShareButton />
          </div>

          <div className="h-px w-12 bg-zinc-800 mx-auto mb-12"></div>
          <p className="text-zinc-600 text-[10px] font-medium tracking-[0.3em] uppercase">
            &copy; {new Date().getFullYear()} {ARTIST_NAME} / PERO Recordings. All Rights Reserved.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;