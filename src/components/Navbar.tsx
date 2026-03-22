import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    
    // Check initial scroll position
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-3 md:py-4 bg-bg-main/95 backdrop-blur-md shadow-sm text-text-primary' 
        : 'pt-6 pb-4 md:pt-8 md:pb-6 bg-gradient-to-b from-black/50 to-transparent text-white'
    }`}>
      <div className="container-custom flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex flex-col items-start leading-tight">
          <span className={`font-bold tracking-wider transition-all duration-300 ${
            scrolled ? 'text-lg md:text-xl text-text-primary' : 'text-xl md:text-2xl text-white'
          }`}>
            HAMAMAT
          </span>
          <span className={`logo-subtitle uppercase transition-all duration-300 ${
            scrolled 
              ? 'text-[0.45rem] md:text-[0.6rem] tracking-[0.05em] md:tracking-[0.08em] opacity-90 text-text-secondary' 
              : 'text-[0.5rem] md:text-[0.65rem] tracking-[0.08em] md:tracking-[0.12em] opacity-90 text-white'
          }`}>
            SHEABUTTER SPA INSTITUTE
          </span>
        </div>
        
        {/* Links */}
        <div className="flex items-center gap-5 md:gap-8">
          <a 
            href="#home" 
            className={`font-bold uppercase tracking-wider transition-colors text-[0.75rem] md:text-sm hover:text-accent`}
          >
            HOME
          </a>
          <a 
            href="#services" 
            className={`font-bold uppercase tracking-wider transition-colors text-[0.75rem] md:text-sm hover:text-accent`}
          >
            SERVICES
          </a>
        </div>
        
      </div>
    </nav>
  );
}
