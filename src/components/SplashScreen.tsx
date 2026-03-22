import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import heroSpa from '../assets/images/herospa.png';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const logoWordRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const topOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    // Cinematic slow zoom
    gsap.to(bgRef.current, {
      scale: 1.15,
      duration: 6,
      ease: "power1.inOut"
    });

    const splitText = logoWordRef.current?.children;

    const tl = gsap.timeline({
      onComplete: () => {
        // Grand Reveal
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 1.5,
          ease: "expo.inOut",
          onComplete: () => {
             document.body.style.overflow = 'auto';
             onComplete();
          }
        });
      }
    });

    // Animate the counter 0 -> 100
    tl.to({ val: 0 }, {
      val: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: function() {
        if (counterRef.current) {
          counterRef.current.innerText = Math.floor(this.targets()[0].val) + "%";
        }
      }
    }, 0);

    // Fade in line width along with counter
    tl.fromTo(lineRef.current,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 1.8, ease: 'power4.inOut' },
      0.2
    )
    
    // Stagger reveal the letters of HAMAMAT incredibly smoothly
    if (splitText) {
      tl.fromTo(splitText, 
        { opacity: 0, y: 60, scale: 0.8 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, stagger: 0.08, ease: 'back.out(2)' },
        1
      );
    }

    // Subtitle glows in
    tl.fromTo(subtitleRef.current,
      { opacity: 0, y: -20, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: 'power2.out' },
      1.6
    );

    // Hold phase, fade out all contents gorgeously before lifting the curtain
    tl.to([logoWordRef.current, subtitleRef.current, lineRef.current, counterRef.current, topOverlayRef.current], {
      opacity: 0,
      y: -40,
      duration: 0.8,
      delay: 1.0,
      stagger: 0.05,
      ease: 'power3.inOut'
    });

    return () => {
      document.body.style.overflow = 'auto'; 
    };
  }, [onComplete]);

  // Break "HAMAMAT" down for letter animation
  const word = "HAMAMAT".split("");

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-[#0A0A0A] flex flex-col items-center justify-center overflow-hidden px-4"
    >
      <div 
        ref={bgRef} 
        className="absolute inset-0 z-0 opacity-40 origin-center"
      >
        <img 
          src={heroSpa} 
          alt="Spa Core Loading Screen" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#1a1a1a]/80 to-[#0A0A0A]/60" />
      </div>

      <div className="relative z-10 flex flex-col items-center w-full">
        {/* Abstract Loading Counter */}
        <div ref={counterRef} className="text-accent/80 font-light text-sm md:text-base tracking-[0.3em] mb-4 h-6 uppercase drop-shadow-md">
          0%
        </div>

        {/* Brand Letters Container */}
        <div ref={logoWordRef} className="flex justify-center text-white font-bold text-5xl md:text-7xl lg:text-[7rem] tracking-[0.08em] mb-8 drop-shadow-[0_4px_30px_rgba(0,0,0,1)]">
          {word.map((letter, i) => (
            <span key={i} className="inline-block transform origin-bottom">
              {letter}
            </span>
          ))}
        </div>
        
        {/* Glowing Divider */}
        <div ref={topOverlayRef} className="relative w-full flex justify-center">
            <div 
            ref={lineRef} 
            className="w-32 md:w-64 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent mb-8 shadow-[0_0_20px_rgba(191,161,129,0.7)]" 
            />
        </div>

        <div ref={subtitleRef} className="logo-subtitle text-white/90 text-[0.7rem] sm:text-sm md:text-base lg:text-[1.1rem] tracking-[0.4em] md:tracking-[0.6em] uppercase text-center w-full max-w-[90vw] drop-shadow-md">
          AUTHENTIC SHEA BUTTER SPA
        </div>
      </div>
    </div>
  );
}
