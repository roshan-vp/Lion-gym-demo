import React from "react";

const Results = () => {
  return (
    <section className="results reveal" id="results">
      <div className="results-img"></div>
      <div className="results-content">
        <h2 className="title-cond">
          100% Commitment <br />
          <span className="text-gold text-italic">to Results</span>
        </h2>
        <p style={{ marginBottom: "30px", marginTop: "20px" }}>
          At Lion Gym, we don't just sell memberships; we guarantee results. Our
          customized training programs and science-backed nutrition plans are
          designed to help you crush your goals. Join us and unleash your inner
          beast.
        </p>
        <div>
          <a href="https://api.whatsapp.com/send/?phone=918921745887&text=Need+Membership+Plan+details&type=phone_number&app_absent=0" className="btn-gold">
            Join Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default Results;
