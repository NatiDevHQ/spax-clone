import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronDown, Search } from 'lucide-react';

import heroSpa from '../assets/images/herospa.png';

interface HeroProps {
  isReady: boolean;
}

export default function Hero({ isReady }: HeroProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isReady) return;

    const tl = gsap.timeline();
    
    tl.fromTo(headingRef.current, 
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    );
    
    tl.fromTo(formRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      "+=0.2"
    );
  }, [isReady]);

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroSpa} 
          alt="Traditional African Spa Experience" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/35" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1 
          ref={headingRef}
          className="text-white font-bold text-4xl md:text-5xl lg:text-[2.5rem] uppercase tracking-[0.08em] leading-[1.1] mb-8"
        >
          BOOK THE EXPERIENCE
        </h1>

        <div 
          ref={formRef}
          className="flex flex-col md:flex-row items-center justify-center gap-4 bg-transparent"
        >
          <div className="relative w-full md:w-auto">
            <select className="input-custom w-full md:w-[280px] appearance-none pr-10">
              <option>KOREA KOREA MASSAGE</option>
              <option>SHEA BUTTER FACIAL</option>
              <option>FOOT SPA TREATMENT</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-accent w-5 h-5 pointer-events-none" />
          </div>

          <div className="relative w-full md:w-auto">
            <select className="input-custom w-full md:w-[200px] appearance-none pr-10">
              <option>MARCH 9</option>
              <option>MARCH 10</option>
              <option>MARCH 11</option>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-accent w-5 h-5 pointer-events-none" />
          </div>

          <button className="btn-primary flex items-center gap-2 w-full md:w-auto justify-center">
            SEARCH
          </button>
        </div>
      </div>
    </section>
  );
}
