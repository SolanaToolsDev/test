'use client'

import { ExternalLink, Copy, CheckCircle, TrendingUp, Users, Shield } from 'lucide-react'
import { useState, useEffect } from 'react'
import Image from 'next/image'

// Custom Buttplug SVG Component
const ButtplugIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C10.9 2 10 2.9 10 4v2h4V4c0-1.1-.9-2-2-2zM8 6v2h8V6H8zm-2 4v8c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-8H6zm2 2h8v6H8v-6z"/>
  </svg>
)

export default function Home() {
  const [copied, setCopied] = useState(false)
  const [bgEffect, setBgEffect] = useState(6)
  const [plugged, setPlugged] = useState(false)
  const contractAddress = "2ZqgkCpvXjzB4NstzBUPSrsYrrbziUv5mC9CsxSQZryG"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(contractAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Add keyboard event listener for 'P' key
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'p') {
        setPlugged(true)
        setTimeout(() => setPlugged(false), 2000)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [])

  return (
    <main className="min-h-screen bg-black text-green-400 font-mono overflow-hidden">
      {/* Terminal-style background */}
      <div className="fixed inset-0 bg-black">
        {bgEffect === 0 && (
          <>
            {/* Animated Grid */}
            <div className="absolute inset-0 opacity-10">
              <div className="grid grid-cols-20 grid-rows-20 h-full">
                {Array.from({ length: 400 }).map((_, i) => (
                  <div key={i} className="border border-green-400/20 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}></div>
                ))}
              </div>
            </div>
            
            {/* Floating Binary Rain */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="absolute text-green-400/30 text-xs animate-bounce" style={{ 
                  left: `${Math.random() * 100}%`, 
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}>
                  010101010101010101010101010101
                </div>
              ))}
            </div>
            
            {/* Pulsing Text */}
            <div className="absolute inset-0 opacity-20">
              <div className="animate-pulse">
                <div className="text-green-400 text-xs p-4">
                  PLUG_PROTOCOL_INITIALIZED<br/>
                  010101010101010101010101010101<br/>
                  THE_PLUG_STAYS_IN<br/>
                  010101010101010101010101010101<br/>
                  COMMUNITY_TAKEOVER_ACTIVE<br/>
                  010101010101010101010101010101
                </div>
              </div>
            </div>
          </>
        )}
        
        {bgEffect === 1 && (
          <>
            {/* Matrix Digital Rain */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className="absolute text-green-400/40 text-sm animate-pulse" style={{ 
                  left: `${Math.random() * 100}%`, 
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random() * 2}s`
                }}>
                  {Array.from({ length: 20 }).map(() => String.fromCharCode(0x30A0 + Math.random() * 96)).join('')}
                </div>
              ))}
            </div>
            
            {/* Scanning Lines */}
            <div className="absolute inset-0">
              <div className="h-1 bg-green-400/30 animate-ping" style={{ animationDuration: '2s' }}></div>
              <div className="h-1 bg-green-400/20 animate-ping mt-20" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}></div>
              <div className="h-1 bg-green-400/25 animate-ping mt-40" style={{ animationDuration: '1.8s', animationDelay: '1s' }}></div>
            </div>
            
            {/* Corner Brackets */}
            <div className="absolute top-4 left-4 text-green-400/50 text-2xl animate-pulse">[</div>
            <div className="absolute top-4 right-4 text-green-400/50 text-2xl animate-pulse">]</div>
            <div className="absolute bottom-4 left-4 text-green-400/50 text-2xl animate-pulse">[</div>
            <div className="absolute bottom-4 right-4 text-green-400/50 text-2xl animate-pulse">]</div>
            
            {/* Pulsing Text */}
            <div className="absolute inset-0 opacity-30">
              <div className="animate-pulse">
                <div className="text-green-400 text-xs p-4">
                  MATRIX_STYLE_ACTIVATED<br/>
                  101010101010101010101010101010<br/>
                  THE_PLUG_NEVER_DIES<br/>
                  101010101010101010101010101010<br/>
                  COMMUNITY_POWER_MAXIMUM<br/>
                  101010101010101010101010101010
                </div>
              </div>
            </div>
          </>
        )}
        
        {bgEffect === 2 && (
          <>
            {/* Cyberpunk Grid */}
            <div className="absolute inset-0 opacity-15">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgb(34, 197, 94)" strokeWidth="0.1" opacity="0.3"/>
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#grid)" />
              </svg>
            </div>
            
            {/* Floating Data Particles */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 25 }).map((_, i) => (
                <div key={i} className="absolute w-2 h-2 bg-green-400/40 rounded-full animate-ping" style={{ 
                  left: `${Math.random() * 100}%`, 
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}></div>
              ))}
            </div>
            
            {/* Glitch Effect */}
            <div className="absolute inset-0 opacity-20">
              <div className="animate-pulse">
                <div className="text-green-400 text-xs p-4" style={{ textShadow: '0 0 10px #22c55e' }}>
                  CYBERPUNK_MODE_ENGAGED<br/>
                  111000111000111000111000111000<br/>
                  BUTTPLUG_LEGACY_LIVES<br/>
                  111000111000111000111000111000<br/>
                  RESISTANCE_IS_FUTILE<br/>
                  111000111000111000111000111000
                </div>
              </div>
            </div>
            
                         {/* Corner Triangles */}
             <div className="absolute top-4 left-4 w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-green-400/50 animate-pulse"></div>
             <div className="absolute top-4 right-4 w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-green-400/50 animate-pulse"></div>
             <div className="absolute bottom-4 left-4 w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-green-400/50 animate-pulse"></div>
             <div className="absolute bottom-4 right-4 w-0 h-0 border-l-4 border-r-4 border-t-8 border-l-transparent border-r-transparent border-t-green-400/50 animate-pulse"></div>
           </>
         )}
         
         {bgEffect === 3 && (
           <>
             {/* Circuit Board Pattern */}
             <div className="absolute inset-0 opacity-20">
               <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <defs>
                   <pattern id="circuit" width="20" height="20" patternUnits="userSpaceOnUse">
                     <path d="M 0 10 L 20 10 M 10 0 L 10 20 M 5 5 L 15 15 M 5 15 L 15 5" fill="none" stroke="rgb(34, 197, 94)" strokeWidth="0.2"/>
                   </pattern>
                 </defs>
                 <rect width="100" height="100" fill="url(#circuit)" />
               </svg>
             </div>
             
             {/* Floating Hexagons */}
             <div className="absolute inset-0 overflow-hidden">
               {Array.from({ length: 15 }).map((_, i) => (
                 <div key={i} className="absolute text-green-400/30 text-lg animate-pulse" style={{ 
                   left: `${Math.random() * 100}%`, 
                   top: `${Math.random() * 100}%`,
                   animationDelay: `${Math.random() * 3}s`,
                   animationDuration: `${2 + Math.random() * 2}s`
                 }}>
                   ⬡
                 </div>
               ))}
             </div>
           </>
         )}
         
         {bgEffect === 4 && (
           <>
             {/* Radar Sweep */}
             <div className="absolute inset-0 opacity-30">
               <div className="absolute top-1/2 left-1/2 w-96 h-96 border border-green-400/50 rounded-full animate-ping" style={{ animationDuration: '4s' }}></div>
               <div className="absolute top-1/2 left-1/2 w-64 h-64 border border-green-400/40 rounded-full animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }}></div>
               <div className="absolute top-1/2 left-1/2 w-32 h-32 border border-green-400/30 rounded-full animate-ping" style={{ animationDuration: '2s', animationDelay: '2s' }}></div>
             </div>
             
             {/* Data Streams */}
             <div className="absolute inset-0 overflow-hidden">
               {Array.from({ length: 8 }).map((_, i) => (
                 <div key={i} className="absolute text-green-400/40 text-xs animate-bounce" style={{ 
                   left: `${Math.random() * 100}%`, 
                   animationDelay: `${Math.random() * 2}s`,
                   animationDuration: `${2 + Math.random() * 2}s`
                 }}>
                   {Array.from({ length: 10 }).map(() => Math.random() > 0.5 ? '1' : '0').join('')}
                 </div>
               ))}
             </div>
           </>
         )}
         
         {bgEffect === 5 && (
           <>
             {/* Glitch Effect */}
             <div className="absolute inset-0 opacity-25">
               <div className="animate-pulse">
                 <div className="text-green-400 text-xs p-4" style={{ 
                   textShadow: '2px 0 #22c55e, -2px 0 #22c55e, 0 2px #22c55e, 0 -2px #22c55e',
                   animation: 'glitch 0.3s infinite'
                 }}>
                   GLITCH_MODE_ACTIVATED<br/>
                   SYSTEM_CORRUPTION_DETECTED<br/>
                   BUTTPLUG_PROTOCOL_OVERRIDE<br/>
                   EMERGENCY_BOOT_SEQUENCE<br/>
                   RESISTANCE_IS_FUTILE
                 </div>
               </div>
             </div>
             
             {/* Random Glitch Blocks */}
             <div className="absolute inset-0 overflow-hidden">
               {Array.from({ length: 20 }).map((_, i) => (
                 <div key={i} className="absolute bg-green-400/20 animate-ping" style={{ 
                   left: `${Math.random() * 100}%`, 
                   top: `${Math.random() * 100}%`,
                   width: `${10 + Math.random() * 50}px`,
                   height: `${10 + Math.random() * 50}px`,
                   animationDelay: `${Math.random() * 3}s`,
                   animationDuration: `${1 + Math.random() * 2}s`
                 }}></div>
               ))}
             </div>
           </>
         )}
         
         {bgEffect === 6 && (
           <>
             {/* Holographic Effect */}
             <div className="absolute inset-0 opacity-20" style={{ top: '80px' }}>
               <div className="animate-pulse">
                 <div className="text-green-400 text-xs p-4" style={{ 
                   textShadow: '0 0 20px #22c55e, 0 0 40px #22c55e',
                   filter: 'blur(0.5px)'
                 }}>
                   PLUG_PROTOCOL_INITIALIZED<br/>
                   COMMUNITY_TAKEOVER_ACTIVE<br/>
                   THE_PLUG_STAYS_IN<br/>
                   NO_MORE_SHADY_DEVS<br/>
                   COMMUNITY_POWER_MAXIMUM
                 </div>
               </div>
             </div>
             
             {/* Holographic Rings */}
             <div className="absolute inset-0">
               {Array.from({ length: 5 }).map((_, i) => (
                 <div key={i} className="absolute top-1/2 left-1/2 w-80 h-80 border border-green-400/30 rounded-full animate-ping" style={{ 
                   animationDuration: `${3 + i}s`,
                   animationDelay: `${i * 0.5}s`,
                   transform: 'translate(-50%, -50%)'
                 }}></div>
               ))}
             </div>
           </>
         )}
         
         {bgEffect === 7 && (
           <>
             {/* Neon City Grid */}
             <div className="absolute inset-0 opacity-15">
               <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <defs>
                   <pattern id="city" width="25" height="25" patternUnits="userSpaceOnUse">
                     <rect width="25" height="25" fill="none" stroke="rgb(34, 197, 94)" strokeWidth="0.1"/>
                     <rect x="5" y="5" width="15" height="15" fill="none" stroke="rgb(34, 197, 94)" strokeWidth="0.05"/>
                   </pattern>
                 </defs>
                 <rect width="100" height="100" fill="url(#city)" />
               </svg>
             </div>
             
             {/* Flying Cars */}
             <div className="absolute inset-0 overflow-hidden">
               {Array.from({ length: 12 }).map((_, i) => (
                 <div key={i} className="absolute text-green-400/50 text-sm animate-pulse" style={{ 
                   left: `${Math.random() * 100}%`, 
                   top: `${Math.random() * 100}%`,
                   animationDelay: `${Math.random() * 3}s`,
                   animationDuration: `${2 + Math.random() * 2}s`
                 }}>
                   🚗
                 </div>
               ))}
             </div>
           </>
         )}
         
         {bgEffect === 8 && (
           <>
             {/* DNA Helix */}
             <div className="absolute inset-0 opacity-20">
               <div className="animate-pulse">
                 <div className="text-green-400 text-xs p-4">
                   DNA_SEQUENCE_ANALYSIS<br/>
                   GENETIC_CODE_DECODED<br/>
                   BUTTPLUG_ORIGINS_TRACED<br/>
                   EVOLUTIONARY_LEAP_DETECTED<br/>
                   NEXT_LEVEL_CONSCIOUSNESS
                 </div>
               </div>
             </div>
             
             {/* DNA Strands */}
             <div className="absolute inset-0 overflow-hidden">
               {Array.from({ length: 6 }).map((_, i) => (
                 <div key={i} className="absolute text-green-400/40 text-lg animate-bounce" style={{ 
                   left: `${20 + i * 15}%`, 
                   animationDelay: `${i * 0.5}s`,
                   animationDuration: `${3 + Math.random() * 2}s`
                 }}>
                   {Array.from({ length: 8 }).map((_, j) => (
                     <div key={j} className="mb-2" style={{ animationDelay: `${j * 0.2}s` }}>
                       {Math.random() > 0.5 ? 'A' : 'T'}
                     </div>
                   ))}
                 </div>
               ))}
             </div>
           </>
         )}
         
         {bgEffect === 9 && (
           <>
             {/* Quantum Particles */}
             <div className="absolute inset-0 opacity-25">
               <div className="animate-pulse">
                 <div className="text-green-400 text-xs p-4">
                   QUANTUM_SUPERPOSITION_ACTIVE<br/>
                   MULTIVERSE_THEORY_CONFIRMED<br/>
                   BUTTPLUG_EXISTS_IN_ALL_TIMELINES<br/>
                   REALITY_IS_AN_ILLUSION<br/>
                   THE_PLUG_IS_ETERNAL
                 </div>
               </div>
             </div>
             
             {/* Quantum Particles */}
             <div className="absolute inset-0 overflow-hidden">
               {Array.from({ length: 40 }).map((_, i) => (
                 <div key={i} className="absolute w-1 h-1 bg-green-400/60 rounded-full animate-ping" style={{ 
                   left: `${Math.random() * 100}%`, 
                   top: `${Math.random() * 100}%`,
                   animationDelay: `${Math.random() * 4}s`,
                   animationDuration: `${1 + Math.random() * 3}s`
                 }}></div>
               ))}
             </div>
             
             {/* Quantum Entanglement Lines */}
             <div className="absolute inset-0">
               <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                 {Array.from({ length: 8 }).map((_, i) => (
                   <line key={i} x1={Math.random() * 100} y1={Math.random() * 100} x2={Math.random() * 100} y2={Math.random() * 100} 
                         stroke="rgb(34, 197, 94)" strokeWidth="0.1" opacity="0.3" className="animate-pulse" 
                         style={{ animationDelay: `${i * 0.3}s` }}/>
                 ))}
               </svg>
             </div>
           </>
         )}
       </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/90 border-b border-green-400/30">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <a href="#" className="text-green-400 font-bold text-xl hover:text-white transition-colors">
                buttplug
              </a>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-green-400 hover:text-white transition-colors">&gt; ABOUT</a>
              <a href="#links" className="text-green-400 hover:text-white transition-colors">&gt; LINKS</a>
            </div>
          </div>
        </div>
      </nav>



      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo Section */}
          <div className="mb-8">
            <div className="inline-block p-6 bg-black border border-green-400/30">
              <div className="w-48 h-16 relative overflow-hidden">
                <Image 
                  src="/logo.jpg" 
                  alt="Buttplug CTO Logo" 
                  fill 
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-green-400">
            <span className="block">&gt; THE_PLUG</span>
            <span className="block text-white">&gt; STAYS_IN</span>
          </h1>
          
          <p className="text-lg md:text-xl text-green-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            &gt; FARTCOIN_DEV_RUGGED_BUTTPLUG<br/>
            &gt; COMMUNITY_TOOK_CONTROL<br/>
            &gt; NOW_ITS_A_MOVEMENT
          </p>

          {/* Contract Address Section */}
          <div className="bg-black border border-green-400/30 p-8 mb-12 max-w-2xl mx-auto">
            <h2 className="text-xl font-bold text-green-400 mb-4">&gt; CONTRACT_ADDRESS</h2>
            <div className="flex items-center justify-between bg-black border border-green-400/50 p-4">
              <code className="text-green-400 font-mono text-lg break-all">
                {contractAddress}
              </code>
              <button 
                onClick={copyToClipboard}
                className="ml-4 p-2 bg-green-400/20 hover:bg-green-400/30 border border-green-400/50 transition-colors"
              >
                {copied ? <CheckCircle className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-green-400" />}
              </button>
            </div>
            <p className="text-green-400/70 text-sm mt-3">&gt; CLICK_TO_COPY_CONTRACT_ADDRESS</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://pump.fun/coin/2ZqgkCpvXjzB4NstzBUPSrsYrrbziUv5mC9CsxSQZryG" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-green-400 text-black font-bold text-lg border border-green-400 hover:bg-green-500 transition-all duration-300">
              &gt; BUY_NOW
            </a>
            
            <a href="#links" className="px-8 py-4 bg-black border border-green-400 text-green-400 font-bold text-lg hover:bg-green-400 hover:text-black transition-all duration-300">
              &gt; VIEW_LINKS
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-black border border-green-400/30 p-8 hover:border-green-400 transition-all duration-300">
              <div className="w-12 h-12 bg-green-400 text-black rounded flex items-center justify-center mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-4">&gt; COMMUNITY_OWNED</h3>
              <p className="text-green-400/80 leading-relaxed">
                &gt; NO_MORE_SHADY_DEVS<br/>
                &gt; COMMUNITY_TOOK_CONTROL<br/>
                &gt; BUILDING_FUTURE_TOGETHER
              </p>
            </div>
            
            <div className="bg-black border border-green-400/30 p-8 hover:border-green-400 transition-all duration-300">
              <div className="w-12 h-12 bg-green-400 text-black rounded flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-4">&gt; TRANSPARENT</h3>
              <p className="text-green-400/80 leading-relaxed">
                &gt; EVERYTHING_ON_CHAIN<br/>
                &gt; NO_HIDDEN_FEES<br/>
                &gt; NO_BULLSHIT
              </p>
            </div>
            
            <div className="bg-black border border-green-400/30 p-8 hover:border-green-400 transition-all duration-300">
              <div className="w-12 h-12 bg-green-400 text-black rounded flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-4">&gt; GROWING</h3>
              <p className="text-green-400/80 leading-relaxed">
                &gt; FROM_RUG_TO_RICHES<br/>
                &gt; COMMUNITY_BUILDING<br/>
                &gt; MOMENTUM_REAL
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Links Section */}
      <section id="links" className="py-20 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-green-400 mb-12">&gt; ESSENTIAL_LINKS</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <a href="https://dexscreener.com/solana/72uues3swrjrgoswxjvcaixgilpmac8fp8nwsz7s7jri" target="_blank" rel="noopener noreferrer" className="group bg-black border border-green-400/30 p-8 hover:border-green-400 transition-all duration-300">
              <div className="w-16 h-16 bg-green-400 text-black rounded flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <ButtplugIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-2">&gt; DEXSCREENER</h3>
              <p className="text-green-400/80">&gt; TRACK_PRICE_AND_VOLUME</p>
            </a>
            
            <a href="https://t.me/buttplugstaysin" target="_blank" rel="noopener noreferrer" className="group bg-black border border-green-400/30 p-8 hover:border-green-400 transition-all duration-300">
              <div className="w-16 h-16 bg-green-400 text-black rounded flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <ButtplugIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-2">&gt; TELEGRAM</h3>
              <p className="text-green-400/80">&gt; JOIN_COMMUNITY_CHAT</p>
            </a>
            
            <a href="https://x.com/buttplugCTO" target="_blank" rel="noopener noreferrer" className="group bg-black border border-green-400/30 p-8 hover:border-green-400 transition-all duration-300">
              <div className="w-16 h-16 bg-green-400 text-black rounded flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <ButtplugIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-2">&gt; TWITTER</h3>
              <p className="text-green-400/80">&gt; FOLLOW_FOR_UPDATES</p>
            </a>
            
            <a href="https://pump.fun/coin/2ZqgkCpvXjzB4NstzBUPSrsYrrbziUv5mC9CsxSQZryG" target="_blank" rel="noopener noreferrer" className="group bg-black border border-green-400/30 p-8 hover:border-green-400 transition-all duration-300">
              <div className="w-16 h-16 bg-green-400 text-black rounded flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                <ButtplugIcon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-2">&gt; PUMP.FUN</h3>
              <p className="text-green-400/80">&gt; TRADE_ON_PUMPFUN</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-green-400/30">
        <div className="max-w-6xl mx-auto text-center">

          <p className="text-green-400/70 mb-4">&gt; THE_PLUG_STAYS_IN_ALWAYS</p>
          <p className="text-green-400/50 text-sm">&gt; © 2024 BUTTPLUG_CTO_COMMUNITY_DRIVEN</p>
        </div>
      </footer>

      {/* Terminal-style floating text */}
      <div className="fixed bottom-4 right-4 text-green-400/30 text-xs animate-pulse">
        {plugged ? (
          <span className="text-green-400 animate-pulse">&gt; PLUGGED_IN_SUCCESSFULLY</span>
        ) : (
          <span>&gt; PRESS_P_TO_PLUG</span>
        )}
      </div>
    </main>
  )
}
