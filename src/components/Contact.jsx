import React, { useState } from "react";
import { useFormik } from "formik";

const Contact = () => {

  const formik = useFormik({
    initialValues: {
      name: "",
      lastName: "",
      email: "",
      messege: "",
    },
    onSubmit: (values) => {
      
      const phone = '8888888888'; // Replace with your actual phone number
      
      const text = `
New Gym enquiry
Name: ${values.name + " " + values.lastName},
${values.email ? `Email: ${values.email}` : ''}
Question: ${values.messege}
      `
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

      window.open(url, "_blank"); 
    },
  });
  return (
    <section className="contact reveal" id="contact">
      <h2 className="title-cond text-center" style={{ textAlign: "center" }}>
        Get In Touch
      </h2>
      <div className="contact-wrapper">
        <div className="contact-form">
          <form onSubmit={formik.handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  onChange={formik.handleChange}
                  id="name"
                  type="text"
                  value={formik.values.name}
                  placeholder="First Name"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  onChange={formik.handleChange}
                  id="lastName"
                  type="text"
                  value={formik.values.lastName}
                  placeholder="Last Name"
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <input
                id="email"
                onChange={formik.handleChange}
                type="email"
                value={formik.values.email}
                placeholder="Email Address (Optional)"
              />
            </div>
            <div className="form-group">
              <textarea
                onChange={formik.handleChange}
                id="messege"
                value={formik.values.messege}
                placeholder="Your Message"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="btn-gold"
              style={{ width: "100%" }}
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="contact-info">
          <div className="info-item">
            <h4>Phone Numbers</h4>
            <a href="tel:+8888888888">
              <p>+91 88888 88888 (Poojappura)</p>
            </a>
            <a href="tel:+8888888888">
              <p>+91 88888 88888 (Sreekariyam, Kesavadasapuram)</p>
            </a>
            <a href="tel:+8888888888">
              <p>+91 88888 88888 (Vattiyoorkavu, Vazhuthacaud)</p>
            </a>
          </div>
          <div className="info-item">
            <h4>Locations</h4>
            <p>Multiple premium facilities across Trivandrum.</p>
          </div>
          <div className="info-item">
            <h4>Hours of Operation</h4>
            <p>16 Hours/24 Hours</p>
          </div>
          <div className="info-item">
            <h4>Working Hours</h4>
            <p>5:30 AM - 9:30 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
