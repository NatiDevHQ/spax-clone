import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutSpa from '../assets/images/aboutspa.png';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-content", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power2.out"
      });

      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        x: 100,
        duration: 0.6,
        delay: 0.2,
        ease: "power2.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="bg-bg-alt section-spacing">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="about-content w-full lg:w-[55%]">
            <h2 className="text-text-primary font-bold text-xl uppercase tracking-[0.08em] mb-8">
              ABOUT US
            </h2>
            <div className="space-y-6 text-text-primary text-base leading-relaxed max-w-[420px]">
              <p>
                Our philosophy originates from the rich African tradition of healing through nature. We craft every massage and treatment using pure, organic raw shea butter harvested by our community, ensuring your skin gets the deepest nourishment possible.
              </p>
              <p>
                Through years of perfecting our craft, we've blended time-honored shea butter techniques with modern spa therapies. Our goal is simple: to give you a personalized, luxurious escape that restores your body's natural glow and rhythm. 
              </p>
            </div>
          </div>

          <div ref={imageRef} className="w-full lg:w-[45%] relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-md">
              <img 
                src={aboutSpa} 
                alt="Hamamat Spa Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-8 left-8 text-white">
                <div className="flex flex-col">
                  <span className="font-bold text-2xl tracking-wider">HAMAMAT</span>
                  <span className="text-[0.65rem] tracking-[0.12em] uppercase opacity-90">SHEABUTTER SPA INSTITUTE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
