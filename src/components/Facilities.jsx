import React from "react";

const Facilities = () => {
  const facilities = [
    "World Class Equipment",
    "24-Hour Operations",
    "Free Parking",
    "20+ Expert Trainers",
    "Nutrition Area",
    "Locker Facility",
  ];

  return (
    <section className="facilities reveal" id="facilities">
      <h2
        className="title-cond text-center"
        style={{ textAlign: "center", marginBottom: "30px" }}
      >
        Our Facilities
      </h2>
      <div className="facilities-grid">
        {facilities.map((facility, index) => (
          <div className="facility-item" key={index}>
            <h3 className="title-cond">{facility}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Facilities;
