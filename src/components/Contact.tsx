import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, MapPin, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power2.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="bg-bg-main section-spacing">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Hours Card */}
          <div className="contact-card bg-bg-alt p-8 rounded-[16px] shadow-[0_4px_20px_rgba(229,211,198,0.12)]">
            <h2 className="text-text-primary font-bold text-xl uppercase tracking-[0.08em] mb-8">
              HOURS
            </h2>
            <ul className="space-y-4">
              {[
                "Sunday 10:00 AM — 7:00 PM",
                "Monday 10:00 AM — 7:00 PM",
                "Tuesday 10:00 AM — 7:00 PM",
                "Wednesday 10:00 AM — 7:00 PM",
                "Thursday 10:00 AM — 7:00 PM",
                "Friday 10:00 AM — 7:00 PM",
                "Saturday 10:00 AM — 7:00 PM"
              ].map((time, i) => (
                <li key={i} className="flex items-center gap-3 text-text-primary text-base">
                  <Clock className="w-4 h-4 text-accent" />
                  {time}
                </li>
              ))}
            </ul>
          </div>

          {/* Location Card */}
          <div className="contact-card bg-bg-alt p-8 rounded-[16px] shadow-[0_4px_20px_rgba(229,211,198,0.12)]">
            <h2 className="text-text-primary font-bold text-xl uppercase tracking-[0.08em] mb-8">
              LOCATION
            </h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3 text-text-secondary text-base">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-1" />
                <span>123 Wellness Street, Spa City</span>
              </div>
              <div className="flex items-center gap-3 text-text-secondary text-base">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+91 98765 43210</span>
              </div>
            </div>
            
            <div className="w-full h-[220px] rounded-[16px] overflow-hidden">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.528574324744!2d-0.183333!3d5.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzMnMDAuMCJOIDDCsDExJzAwLjAiVw!5e0!3m2!1sen!2sgh!4v1620000000000!5m2!1sen!2sgh" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
