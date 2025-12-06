
import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Welcome } from './components/Welcome';
import { MusicPlayer } from './components/MusicPlayer';
import { Countdown } from './components/Countdown';
import { ParallaxPlanet, FloatingStar, CosmicBackground } from './components/ParallaxElements';
import { COUPLE_DATA, ASSETS, UI_TEXT, CONFIG } from './constants';
import { MapPin, Copy, CheckCircle, Sparkles, Instagram, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName, setGuestName] = useState(CONFIG.defaultGuestName);
  
  // URL Param logic
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('to');
    if (name) {
      setGuestName(name.replace(/_/g, ' '));
    }
  }, []);

  const handleEnter = () => {
    setHasEntered(true);
    if (CONFIG.autoPlayMusic) {
        setIsPlaying(true); 
    }
  };

  // Scroll Hooks for Parallax
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  
  const yPlanet1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const yPlanet2 = useTransform(scrollY, [0, 1000], [0, -150]);
  const yText = useTransform(scrollY, [0, 500], [0, 100]);

  // Copy to clipboard
  const [copied, setCopied] = useState(false);
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-[#fffbeb] text-indigo-950 overflow-hidden">
      
      {/* Welcome Screen Overlay */}
      {!hasEntered && <Welcome guestName={guestName} onEnter={handleEnter} />}

      {/* Persistent Music Player */}
      {hasEntered && <MusicPlayer isPlaying={isPlaying} togglePlay={() => setIsPlaying(!isPlaying)} />}

      {/* Flying Parallax Background Elements (Full Page) */}
      <CosmicBackground />

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden border-b-8 border-black">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50 pointer-events-none"></div>
        <FloatingStar className="top-10 left-10 w-8 h-8" delay={0} />
        <FloatingStar className="top-40 right-20 w-6 h-6" delay={1} />
        <FloatingStar className="bottom-20 left-1/4 w-10 h-10" delay={2} />

        {/* Hero Specific Parallax Planets (foreground) */}
        <ParallaxPlanet yOffset={yPlanet1} color="bg-indigo-500" className="w-24 h-24 md:w-40 md:h-40 top-20 right-10 md:right-32 opacity-80" />
        <ParallaxPlanet yOffset={yPlanet2} color="bg-yellow-400" className="w-16 h-16 md:w-24 md:h-24 bottom-32 left-10 md:left-32 opacity-80" />

        <motion.div 
          style={{ y: yText }}
          className="relative z-10 px-4"
        >
          <div className="inline-block bg-yellow-400 border-4 border-black px-6 py-2 mb-8 transform -rotate-3 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:rotate-0 transition-transform duration-300">
            <span className="font-bold tracking-[0.3em] uppercase text-sm md:text-xl font-display">{UI_TEXT.hero.saveTheDate}</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-display font-black text-indigo-900 leading-[0.85] mb-6 drop-shadow-xl stroke-text">
            {COUPLE_DATA.groomName}<br/>
            <span className="text-yellow-500 text-7xl md:text-8xl">&</span><br/>
            {COUPLE_DATA.brideName}
          </h1>

          <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-1 mt-6 font-bold tracking-[0.2em] text-sm md:text-base">
            <Sparkles size={16} className="text-yellow-400" />
            <span>{UI_TEXT.hero.tagline}</span>
            <Sparkles size={16} className="text-yellow-400" />
          </div>

          <div className="mt-12">
             <motion.div 
               animate={{ y: [0, 10, 0] }} 
               transition={{ repeat: Infinity, duration: 1.5 }}
             >
               <svg className="w-10 h-10 mx-auto text-indigo-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
             </motion.div>
          </div>
        </motion.div>
      </section>

      {/* --- COUNTDOWN --- */}
      <section className="bg-yellow-400 border-b-8 border-black py-12 relative overflow-hidden z-10">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/checkerboard.png')]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
           <h2 className="text-2xl md:text-4xl font-black font-display uppercase tracking-widest mb-8 border-y-4 border-black py-2 inline-block bg-white px-8 transform -rotate-1">{UI_TEXT.countdown.title}</h2>
           <Countdown />
        </div>
      </section>

      {/* --- COUPLE PROFILE ("THE PILOTS") --- */}
      <section className="bg-indigo-900 py-24 px-4 relative overflow-hidden z-10">
        {/* Decorative Background */}
        <div className="absolute inset-0 checker-pattern opacity-10"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-display text-white mb-2 uppercase drop-shadow-[5px_5px_0px_#000]">{UI_TEXT.couple.title}</h2>
            <p className="text-yellow-400 font-bold tracking-widest uppercase">{UI_TEXT.couple.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 md:gap-8 items-center">
             {/* Groom Card */}
             <div className="relative group">
                <div className="absolute inset-0 bg-yellow-400 transform translate-x-4 translate-y-4 border-4 border-black"></div>
                <div className="relative bg-white border-4 border-black p-6 transition-transform duration-300 group-hover:-translate-x-2 group-hover:-translate-y-2">
                  <div className="flex justify-between items-start mb-4 border-b-4 border-black pb-2">
                    <div>
                      <h3 className="text-4xl font-display font-black text-indigo-900 uppercase leading-none">{COUPLE_DATA.groomName}</h3>
                      <span className="bg-indigo-900 text-white text-xs font-bold px-2 py-1 uppercase">{COUPLE_DATA.groomRole}</span>
                    </div>
                    <div className="text-right">
                       <p className="text-xs font-bold uppercase text-gray-500">{COUPLE_DATA.groomStats.label}</p>
                       <div className="flex gap-1">
                           {[1,2,3].map(i => <div key={i} className={`w-8 h-2 ${COUPLE_DATA.groomStats.color}`}></div>)}
                       </div>
                    </div>
                  </div>
                  
                  <div className="w-full aspect-[4/5] bg-gray-200 border-4 border-black overflow-hidden mb-6 relative">
                     <img src={ASSETS.groom} alt="Groom" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110" />
                     <div className="absolute bottom-0 left-0 bg-yellow-400 text-black font-bold px-3 py-1 border-t-4 border-r-4 border-black">{UI_TEXT.couple.level}</div>
                  </div>

                  <p className="font-bold text-gray-700 mb-6 min-h-[3rem]">"{COUPLE_DATA.groomFull}"<br/><span className="text-sm font-normal text-gray-500">{COUPLE_DATA.groomParents}</span></p>

                  <a href={COUPLE_DATA.groomInstagram} target="_blank" rel="noreferrer" className="block w-full bg-black text-white py-4 font-bold uppercase text-center hover:bg-yellow-400 hover:text-black transition-colors border-2 border-transparent hover:border-black flex items-center justify-center gap-2">
                    <Instagram size={20} /> {UI_TEXT.couple.followButton}
                  </a>
                </div>
             </div>

             {/* Bride Card */}
             <div className="relative group md:mt-12">
                <div className="absolute inset-0 bg-cyan-400 transform -translate-x-4 translate-y-4 border-4 border-black"></div>
                <div className="relative bg-white border-4 border-black p-6 transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2">
                  <div className="flex justify-between items-start mb-4 border-b-4 border-black pb-2">
                    <div>
                      <h3 className="text-4xl font-display font-black text-indigo-900 uppercase leading-none">{COUPLE_DATA.brideName}</h3>
                      <span className="bg-indigo-900 text-white text-xs font-bold px-2 py-1 uppercase">{COUPLE_DATA.brideRole}</span>
                    </div>
                    <div className="text-right">
                       <p className="text-xs font-bold uppercase text-gray-500">{COUPLE_DATA.brideStats.label}</p>
                       <div className="flex gap-1">
                          {[1,2,3].map(i => <div key={i} className={`w-8 h-2 ${COUPLE_DATA.brideStats.color}`}></div>)}
                       </div>
                    </div>
                  </div>
                  
                  <div className="w-full aspect-[4/5] bg-gray-200 border-4 border-black overflow-hidden mb-6 relative">
                     <img src={ASSETS.bride} alt="Bride" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110" />
                     <div className="absolute bottom-0 right-0 bg-cyan-400 text-black font-bold px-3 py-1 border-t-4 border-l-4 border-black">{UI_TEXT.couple.level}</div>
                  </div>

                  <p className="font-bold text-gray-700 mb-6 min-h-[3rem]">"{COUPLE_DATA.brideFull}"<br/><span className="text-sm font-normal text-gray-500">{COUPLE_DATA.brideParents}</span></p>

                  <a href={COUPLE_DATA.brideInstagram} target="_blank" rel="noreferrer" className="block w-full bg-black text-white py-4 font-bold uppercase text-center hover:bg-cyan-400 hover:text-black transition-colors border-2 border-transparent hover:border-black flex items-center justify-center gap-2">
                    <Instagram size={20} /> {UI_TEXT.couple.followButton}
                  </a>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- LOCATION SECTION --- */}
      <section className="py-20 bg-[#fffbeb] relative border-b-8 border-black z-10">
         <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-stretch gap-10">
            <div className="md:w-1/2">
               <div className="h-full bg-white border-4 border-black p-8 shadow-[12px_12px_0px_0px_#4c1d95] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="bg-red-500 p-2 border-2 border-black">
                        <MapPin className="text-white w-6 h-6" />
                      </div>
                      <h2 className="text-4xl font-display font-bold text-indigo-900 uppercase">{UI_TEXT.location.title}</h2>
                    </div>
                    
                    <div className="space-y-6">
                       <div>
                          <h4 className="font-bold text-2xl font-display uppercase">{COUPLE_DATA.locationName}</h4>
                          <p className="text-gray-600 font-mono mt-2 border-l-4 border-gray-300 pl-4">{COUPLE_DATA.locationAddress}</p>
                       </div>
                       
                       <div className="bg-yellow-100 p-4 border-4 border-black relative">
                          <div className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 border-2 border-black transform rotate-12">{UI_TEXT.location.requiredLabel}</div>
                          <p className="font-black text-xl uppercase">{UI_TEXT.location.dateLabel} {new Date(COUPLE_DATA.date).toLocaleDateString()}</p>
                          <p className="font-bold font-mono">{UI_TEXT.location.timeLabel}</p>
                       </div>
                    </div>
                  </div>
                  
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="mt-8 block w-full bg-indigo-900 text-white text-center py-4 font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-black border-4 border-transparent hover:border-black transition-all"
                  >
                    {UI_TEXT.location.button}
                  </a>
               </div>
            </div>
            <div className="md:w-1/2 min-h-[300px] border-4 border-black overflow-hidden shadow-[12px_12px_0px_0px_#22d3ee] relative bg-gray-200">
               <iframe 
                 src={COUPLE_DATA.mapUrl} 
                 width="100%" 
                 height="100%" 
                 style={{border:0}} 
                 allowFullScreen 
                 loading="lazy"
                 className="grayscale hover:grayscale-0 transition-all duration-500"
               ></iframe>
               {/* Map overlay decorations */}
               <div className="absolute top-4 left-4 bg-white border-2 border-black px-2 py-1 font-mono text-xs font-bold">{UI_TEXT.location.gpsActive}</div>
               <div className="absolute bottom-4 right-4 bg-white border-2 border-black px-2 py-1 font-mono text-xs font-bold animate-pulse">{UI_TEXT.location.scanning}</div>
            </div>
         </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section className="bg-black py-20 relative overflow-hidden z-10">
        {/* Marquee Separator */}
        <div className="absolute top-0 left-0 w-full bg-yellow-400 border-b-4 border-black py-2 overflow-hidden whitespace-nowrap z-10">
           <motion.div 
             animate={{ x: [0, -1000] }} 
             transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
             className="inline-block text-black font-black font-display text-xl uppercase"
           >
             {Array(5).fill(UI_TEXT.gallery.marquee).join("")}
           </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b-4 border-white pb-4">
             <h2 className="text-5xl md:text-8xl font-display font-black text-white uppercase leading-none">
               {UI_TEXT.gallery.title}<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">{UI_TEXT.gallery.titleHighlight}</span>
             </h2>
             <p className="text-white font-mono text-right mt-4 md:mt-0 whitespace-pre-line">
               {UI_TEXT.gallery.systemStatus}
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
            {ASSETS.gallery.map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`
                  relative group border-4 border-white overflow-hidden bg-gray-900
                  ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''}
                  ${idx === 3 ? 'md:col-span-2' : ''}
                `}
              >
                {/* Glitch Overlay Effect on Hover */}
                <div className="absolute inset-0 bg-cyan-500 mix-blend-color opacity-0 group-hover:opacity-50 transition-opacity duration-100 z-10 pointer-events-none"></div>
                
                <img 
                  src={img} 
                  alt="Gallery" 
                  className="w-full h-full object-cover grayscale transition-all duration-300 group-hover:scale-110 group-hover:grayscale-0" 
                />
                
                <div className="absolute bottom-0 left-0 bg-white text-black font-bold px-3 py-1 font-mono text-xs border-t-4 border-r-4 border-black z-20">
                   {UI_TEXT.gallery.imgPrefix}{idx + 1}
                </div>
                
                {/* Decorative Corners */}
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-white"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-white"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- GIFT / CTA SECTION --- */}
      <section className="py-24 bg-[#fffbeb] text-center border-b-8 border-black pattern-grid-lg z-10 relative">
        <div className="max-w-2xl mx-auto px-4 relative z-10">
           <Zap className="w-16 h-16 mx-auto mb-6 text-indigo-900 fill-yellow-400" />
           <h2 className="text-5xl font-display font-black text-indigo-900 mb-6 uppercase">{UI_TEXT.gift.title}</h2>
           <p className="mb-10 text-gray-700 font-bold text-lg">{UI_TEXT.gift.description}</p>
           
           <div className="bg-white border-4 border-black p-10 shadow-[15px_15px_0px_0px_#4c1d95] inline-block w-full transform rotate-1 hover:rotate-0 transition-transform duration-300">
              <div className="flex justify-between items-center mb-6 border-b-4 border-gray-200 pb-4">
                 <span className="font-mono text-gray-500 font-bold">BANK_ID</span>
                 <span className="font-black text-xl">{COUPLE_DATA.bankName}</span>
              </div>
              
              <p className="text-4xl font-black tracking-widest mb-2 font-display">{COUPLE_DATA.bankNumber}</p>
              <p className="text-gray-500 font-bold mb-8 uppercase tracking-widest">A/N {COUPLE_DATA.bankHolder}</p>
              
              <button 
                onClick={() => copyToClipboard(COUPLE_DATA.bankNumber)}
                className="group w-full bg-yellow-400 py-4 font-black uppercase tracking-wider border-4 border-black shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
              >
                {copied ? <CheckCircle className="w-6 h-6 text-black" /> : <Copy className="w-6 h-6 text-black" />}
                {copied ? UI_TEXT.gift.copyButtonSuccess : UI_TEXT.gift.copyButton}
              </button>
           </div>
        </div>
        
        {/* Footer */}
        <div className="mt-24 text-center text-indigo-900 text-sm font-mono">
           <p className="mb-2 uppercase tracking-widest">End of Transmission</p>
           <p>© 2024 Cosmic Union. Crafted in the Stars.</p>
        </div>
      </section>

    </div>
  );
};

export default App;
