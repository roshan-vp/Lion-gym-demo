import React, { useState } from "react";

const Branches = () => {
  const branches = [
    {
      id: 1,
      name: "Vattiyoorkavu",
      address: "123 Main Road, Vattiyoorkavu, Trivandrum",
      mapSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4007.3876996939175!2d76.9892929!3d8.525032399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bb0b9b642b91%3A0x38325ef579155c4a!2sLION%20GYM%20Vattiyoorkavu!5e1!3m2!1sen!2sin!4v1772590650613!5m2!1sen!2sin",
    },
    {
      id: 2,
      name: "Sreekariyam",
      address: "45 NH Road, Sreekariyam, Trivandrum",
      mapSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4007.13720541154!2d76.9157924!3d8.5488919!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bfb5a07655ff%3A0xf740d09b1d7f633f!2sLion%20Gym%20Sreekariyam!5e1!3m2!1sen!2sin!4v1772590892739!5m2!1sen!2sin",
    },
    {
      id: 3,
      name: "Mukkola",
      address: "78 Junction, Mukkola, Trivandrum",
      mapSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4007.167862216779!2d76.9869626!3d8.5459754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05b9952eb0cbed%3A0x1f256f2e7e45044!2sLion%20Gym!5e1!3m2!1sen!2sin!4v1772590980785!5m2!1sen!2sin",
    },
    {
      id: 4,
      name: "Vazhuthacaud",
      address: "3rd and 4th Floor, Sree Valsam Building",
      mapSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4007.6509055814518!2d76.9581407!3d8.499890500000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bb9ab44acecb%3A0x9703d743b9d7b381!2sLion%20Gym%20Vazhuthacaud!5e1!3m2!1sen!2sin!4v1772591027051!5m2!1sen!2sin"
    },
    {
      id: 5,
      name: "Kesavadasapuram",
      address: "Second Floor, MVPP Building, opposite Hotel Paragon",
      mapSrc:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4007.349005879998!2d76.9342149!3d8.5287223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05b9134e084595%3A0xc772260d65128f47!2sLion%20Gym%20Kesavadasapuram!5e1!3m2!1sen!2sin!4v1772591193901!5m2!1sen!2sin"
    },
    {
      id: 6,
      name: "Poojappura",
      address: "Ward 42, A Square, Door No. 2677, 3 and 2677/5, Poojappura Main Rd",
      mapSrc:
        "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4007.687470613946!2d76.9797974!3d8.4963919!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05bb8972b7628d%3A0x295f86f88b94a6f8!2sLion%20Gym%20Poojappura!5e1!3m2!1sen!2sin!4v1772591244930!5m2!1sen!2sin"
    },

  ];

  const [activeBranch, setActiveBranch] = useState(branches[0]);

  return (
    <section className="branches reveal" id="branches">
      <h2 className="title-cond text-center" style={{ textAlign: "center" }}>
        Our Branches
      </h2>
      <div className="branches-content">
        <div className="branch-list">
          {branches.map((branch) => (
            <div
              key={branch.id}
              className={`branch-card ${activeBranch.id === branch.id ? "active" : ""}`}
              onClick={() => setActiveBranch(branch)}
            >
              <h3 className="title-cond">{branch.name}</h3>
              <p>{branch.address}</p>
              <button
                className="btn-ghost"
                style={{ padding: "10px 20px", fontSize: "0.9rem" }}
              >
                View on Map <span className="arrow">→</span>
              </button>
            </div>
          ))}
        </div>
        <div className="map-container">
          <iframe
            src={activeBranch.mapSrc}
            allowFullScreen=""
            loading="lazy"
            title={`${activeBranch.name} Location`}
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Branches;
