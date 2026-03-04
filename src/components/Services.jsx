import React from "react";

const Services = () => {
  const servicesData = [
    {
      title: "Strength Training",
      desc: "Build muscle, increase power, and transform your physique with our elite strength equipment.",
      img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Cardio & Endurance",
      desc: "Burn fat and boost stamina with top-of-the-line treadmills, bikes, and rowing machines.",
      img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
    },
    {
      title: "Nutrition Coaching",
      desc: "Get customized meal plans tailored to your fitness goals from certified nutrition experts.",
      img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop",
    },
  ];

  return (
    <section className="services reveal" id="services">
      <h2 className="title-cond text-center">Our Programs</h2>
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.img} alt={service.title} />
            <div className="service-overlay">
              <h3 className="title-cond">{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
