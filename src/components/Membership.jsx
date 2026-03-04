import React from "react";

const Membership = () => {
  return (
    <section className="membership reveal" id="membership">
      <h2 className="title-cond" style={{ marginBottom: "10px" }}>
        Membership Plans
      </h2>
      <p style={{ marginBottom: "40px" }}>
        Choose the perfect plan for your fitness journey.
      </p>

      <div className="pricing-grid">
        <div className="plan-card">
          <h3 className="title-cond">Basic</h3>
          <div className="plan-price">
            ₹999<span>/mo</span>
          </div>
          <ul className="plan-features">
            <li>Access to gym floor</li>
            <li>Basic equipment orientation</li>
            <li>Locker room access</li>
            <li>Free Wi-Fi</li>
          </ul>
          <a
            href="#join"
            className="btn-ghost"
            style={{ width: "100%", justifyContent: "center" }}
          >
            Select Plan
          </a>
        </div>

        <div className="plan-card featured">
          <div className="badge-pop">Most Popular</div>
          <h3 className="title-cond">Pro</h3>
          <div className="plan-price">
            ₹1999<span>/mo</span>
          </div>
          <p>Everything in Basic, plus:</p>
          <ul className="plan-features">
            <li>Group fitness classes</li>
            <li>1 Personal training session</li>
            <li>Nutrition consultation</li>
            <li>Guest passes (2/mo)</li>
          </ul>
          <a
            href="#join"
            className="btn-gold"
            style={{ width: "100%", textAlign: "center" }}
          >
            Select Plan
          </a>
        </div>

        <div className="plan-card">
          <h3 className="title-cond">Lion</h3>
          <div className="plan-price">
            ₹3499<span>/mo</span>
          </div>
          <ul className="plan-features">
            <li>Full Pro access</li>
            <li>Unlimited personal training</li>
            <li>Customized meal plan</li>
            <li>Recovery zone access</li>
            <li>Unlimited guest passes</li>
          </ul>
          <a
            href="#join"
            className="btn-ghost"
            style={{ width: "100%", justifyContent: "center" }}
          >
            Select Plan
          </a>
        </div>
      </div>
    </section>
  );
};

export default Membership;
