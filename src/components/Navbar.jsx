import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);

    if (targetId === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const offsetTop =
        targetElement.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <a
          href="#"
          className="nav-logo"
          onClick={(e) => handleNavClick(e, "#")}
        >
          <h1>
            LION <span className="text-gold">GYM</span>
          </h1>
        </a>
        <div className="nav-links">
          <a href="#" onClick={(e) => handleNavClick(e, "#")}>
            Home
          </a>
          <a href="#branches" onClick={(e) => handleNavClick(e, "#branches")}>
            Branches
          </a>
          <a href="#services" onClick={(e) => handleNavClick(e, "#services")}>
            Services
          </a>
          <a href="#reviews" onClick={(e) => handleNavClick(e, "#reviews")}>
            Reviews
          </a>
          <a href="#gallery" onClick={(e) => handleNavClick(e, "#gallery")}>
            Gallery
          </a>
          <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")}>
            Contact
          </a>
        </div>
        <div className="nav-right">
          <a
            target="_blank"
            href="https://api.whatsapp.com/send/?phone=918921745887&text=Need+Membership+Plan+details&type=phone_number&app_absent=0"
            className="btn-gold"
          >
            Join Today
          </a>
          <div className="hamburger" onClick={() => setMenuOpen(true)}>
            ☰
          </div>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div className="close-menu" onClick={() => setMenuOpen(false)}>
          ×
        </div>
        <a href="#" onClick={(e) => handleNavClick(e, "#")}>
          Home
        </a>
        <a href="#branches" onClick={(e) => handleNavClick(e, "#branches")}>
          Branches
        </a>
        <a href="#services" onClick={(e) => handleNavClick(e, "#services")}>
          Services
        </a>
        <a href="#reviews" onClick={(e) => handleNavClick(e, "#reviews")}>
          Reviews
        </a>
        <a href="#gallery" onClick={(e) => handleNavClick(e, "#gallery")}>
          Gallery
        </a>
        <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")}>
          Contact
        </a>
        <a
          target="_blank"
          href="https://api.whatsapp.com/send/?phone=918921745887&text=Need+Membership+Plan+details&type=phone_number&app_absent=0"
          className="btn-gold"
          onClick={() => setMenuOpen(false)}
        >
          Join Today
        </a>
      </div>
    </>
  );
};

export default Navbar;
