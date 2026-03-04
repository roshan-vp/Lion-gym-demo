import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="hero-overlay"></div>
      <div className="hero-content reveal">
        <img src="assets/lionLogo.avif" alt="" />
        <div className="hero-tag">Training · Diet · Personal Care</div>
        <h1 className="hero-heading">
          Train Hard.
          <br />
          <span className="text-gold text-italic">Stay Strong.</span>
        </h1>
        <p className="hero-subtext">
          Elite equipment. Expert trainers. Real results.
        </p>
        <div className="hero-buttons">
          <a target="_blank" href="https://api.whatsapp.com/send/?phone=918921745887&text=Need+Membership+Plan+details&type=phone_number&app_absent=0" className="btn-gold">
            Join Today
          </a>
          <a href="#branches" className="btn-ghost">
            Explore Branches <span className="arrow">→</span>
          </a>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
