import { useEffect, useState } from "react";
import "./Hero.css";

function Hero() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="hero-container">
      <div className={`card ${animate ? "show" : ""}`}>
        <h2>Creative Animation</h2>
        <p>
          Smooth React animation with modern glass UI design.
        </p>
        <button>Explore</button>
      </div>
    </div>
  );
}

export default Hero;