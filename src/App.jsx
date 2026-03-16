import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const statsRef = useRef(null);
  const carRef = useRef(null);
  const roadRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(headlineRef.current, 
      { y: -100, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1.8, ease: "power3.out" }
    );

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "+=500%",
        scrub: true,
        pin: true,
        anticipatePin: 1
      }
    });

   
    tl.to(roadRef.current, {
      x: 0,  
      ease: "none"
    }, 0)

    
    .to(carRef.current, {
      x: "80vw",
      y: "3vh",
      ease: "none"
    }, 0)

    .fromTo(statsRef.current, 
      { opacity: 0, y: 60, scale: 0.8 }, 
      { opacity: 1, y: 0, scale: 1, duration: 1.2 }, 
      0.25
    )

    .to(headlineRef.current, {
      scale: 0.95,
      opacity: 0.9
    }, 0.6);

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section ref={heroRef} className="h-screen w-screen relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] to-[#1a1a1a] text-white">
      
      {/* HEADLINE - KAM GAP */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 px-4 z-30">
        <h1 ref={headlineRef} className="text-[3.5rem] md:text-[5rem] lg:text-[5rem] font-black uppercase tracking-[0.8em] bg-gradient-to-r from-[#00d4ff] via-[#ff00ff] to-[#ff6b9d] bg-clip-text text-transparent leading-[0.8]">
          WELCOME ITZ FIZZ
        </h1>
      </div>

      {/* STATS - KAM GAP */}
      <div className="absolute bottom-44 left-1/2 -translate-x-1/2 flex gap-12 z-40 opacity-0" ref={statsRef}>
        <div className="text-center min-w-[100px] drop-shadow-xl">
          <div className="text-[2.8rem] md:text-[4rem] font-black text-[#00ff88] mb-1.5">98%</div>
          <div className="text-sm md:text-base font-semibold text-white tracking-wide">Client Happiness</div>
        </div>
        <div className="text-center min-w-[100px] drop-shadow-2xl">
          <div className="text-[2.8rem] md:text-[4rem] font-black text-[#00ccff] mb-1.5">500K+</div>
          <div className="text-sm md:text-base font-semibold text-white tracking-wide">Active Users</div>
        </div>
        <div className="text-center min-w-[100px] drop-shadow-2xl">
          <div className="text-[2.8rem] md:text-[4rem] font-black text-[#ff66cc] mb-1.5">24/7</div>
          <div className="text-sm md:text-base font-semibold text-white tracking-wide">Support</div>
        </div>
      </div>

     
      <div ref={roadRef} className="absolute bottom-0 left-0 w-screen h-[50vh] z-10 overflow-hidden">
        <img 
          src="images/road.jpg" 
          alt="Road" 
          className="w-screen h-full object-cover brightness-60 contrast-120"
        />
       
        <div className="absolute top-[45%] left-0 w-screen h-3 bg-gradient-to-r from-transparent via-yellow-400/95 to-transparent pointer-events-none"></div>
        <div className="absolute top-[45%] left-[10%] w-screen h-3 bg-gradient-to-r from-transparent via-yellow-400/95 to-transparent pointer-events-none"></div>
        <div className="absolute bottom-8 w-screen h-2 bg-white/70 pointer-events-none"></div>
      </div>

     
      <div ref={carRef} className="absolute bottom-[22vh] left-[-12vw] w-[24rem] md:w-[32rem] z-20 drop-shadow-[0_35px_60px_rgba(0,0,0,0.95)]">
        <img 
          src="images/car.png" 
          alt="Sports Car" 
          className="w-full h-auto object-contain brightness-115"
        />
      </div>
    </section>
  );
};

export default Hero;
