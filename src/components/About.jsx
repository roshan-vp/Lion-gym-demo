import React from "react";

const About = () => {
  return (
    <section className="about reveal" id="about">
      <div className="about-img">
        <div className="gold-border"></div>
        <img
          src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Workout"
        />
        <div className="badge">
          <span>100%</span>
          Results
          <br />
          Guaranteed
        </div>
      </div>
      <div className="about-content">
        <span className="section-label">About Lion Gym</span>
        <h2 className="title-cond">
          Your Body,
          <br />
          <span className="text-gold text-italic">Our Mission</span>
        </h2>
        <p>
          Welcome to LION GYM, where premium fitness meets real results. We
          provide an elite environment, top-tier equipment, and expert trainers
          dedicated to transforming your body and maximizing your potential.
          Whether you're a beginner or a professional athlete, our facilities
          are designed to push you beyond your limits.
        </p>
        <a href="https://api.whatsapp.com/send/?phone=918921745887&text=Need+Membership+Plan+details&type=phone_number&app_absent=0" className="btn-gold">
          Join Today
        </a>
      </div>
    </section>
  );
};

export default About;
