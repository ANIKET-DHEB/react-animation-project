import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Hero.css";

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const heroRef = useRef();
  const titleRef = useRef();
  const statsRef = useRef();
  const circleRef = useRef();

  useEffect(() => {
    const letters = titleRef.current.querySelectorAll("span");

    // Intro animation
    gsap.from(letters, {
      y: 80,
      opacity: 0,
      stagger: 0.06,
      duration: 1,
      ease: "power3.out"
    });

    gsap.from(statsRef.current.children, {
      y: 30,
      opacity: 0,
      stagger: 0.2,
      delay: 0.8,
      duration: 0.8,
      ease: "power2.out"
    });

    // Scroll animation
    gsap.to(circleRef.current, {
      x: 500,
      rotate: 360,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true
      }
    });

  }, []);

  const text = "WELCOME ITZ FIZZ".split("");

  return (
    <section className="hero" ref={heroRef}>
      <h1 ref={titleRef} className="title">
        {text.map((char, i) => (
          <span key={i}>{char === " " ? "\u00A0" : char}</span>
        ))}
      </h1>

      <div className="stats" ref={statsRef}>
        <div>+120% Growth</div>
        <div>98% Satisfaction</div>
        <div>5X Faster Delivery</div>
      </div>

      <div className="circle" ref={circleRef}></div>
    </section>
  );
}

export default Hero;