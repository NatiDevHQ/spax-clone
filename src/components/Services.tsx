import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, ChevronLeft } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

import footSpa from '../assets/images/footspa.png';
import groupSpa from '../assets/images/groupspa.png';

const services = [
  {
    title: "Facial",
    description: "Deep cleanse and radiant skin renewal using pure shea butter to naturally exfoliate and deeply moisturize.",
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Foot Spa",
    description: "Relieve tension and soothe aching feet with our signature shea butter scrub and reflexology message.",
    image: footSpa
  },
  {
    title: "Group Packages",
    description: "Share the ultimate relaxation experience with friends and family. A customized spa day for your entire group.",
    image: groupSpa
  },
  {
    title: "Make Shea Butter",
    description: "Immerse yourself in our hands-on workshop. Learn the traditional art of making fresh shea butter from scratch.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80"
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        duration: 0.4,
        stagger: 0.2,
        ease: "power2.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="bg-bg-main section-spacing overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-0 mb-10 md:mb-12">
          <h2 className="text-text-primary font-bold text-xl uppercase tracking-[0.08em] text-center sm:text-left">
            OUR TOP SERVICES
          </h2>
          <div className="flex gap-2">
             <button className="w-8 h-8 rounded-full border border-accent flex items-center justify-center text-text-secondary hover:bg-accent hover:text-white transition-all">
                <ChevronLeft className="w-4 h-4" />
             </button>
             <button className="w-8 h-8 rounded-full border border-accent flex items-center justify-center text-text-secondary hover:bg-accent hover:text-white transition-all">
                <ChevronRight className="w-4 h-4" />
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {services.map((service, index) => (
            <div 
              key={index}
              ref={(el) => (cardsRef.current[index] = el!)}
              className="flex flex-col items-center text-center group transition-transform duration-200 hover:scale-[1.04]"
            >
              <div className="w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] md:w-[160px] md:h-[160px] lg:w-[220px] lg:h-[220px] rounded-full overflow-hidden mb-6 shadow-sm group-hover:shadow-[0_0_20px_rgba(191,161,129,0.12)] transition-shadow">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-text-primary font-bold text-base tracking-[0.04em] mb-2 uppercase">
                {service.title}
              </h3>
              <p className="text-text-secondary text-base leading-relaxed mb-6 max-w-[220px]">
                {service.description}
              </p>
              <button className="btn-primary">
                BOOK NOW
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
