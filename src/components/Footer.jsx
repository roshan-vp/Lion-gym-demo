import React from "react";
import { Facebook, Instagram, Youtube } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <h2>
            LION <span>GYM</span>
          </h2>
          <p>
            Elite personal training, world-class equipment, and a community
            dedicated to real fitness results in Trivandrum.
          </p>
          <div>
            <div className="socials">
                <a className="social-id fb" target="_blank" href="https://www.facebook.com/liongymsreekariyam"><Facebook /></a>
                <a className="social-id ig" target="_blank" href="https://www.instagram.com/liongymsreekariyam"><Instagram /></a>
                <a className="social-id yt" target="_blank" href="https://youtube.com/@liongymofficial"><Youtube /></a>
            </div>
            <a className="email-id" href="mailto:liongymsreekariyam@gmail.com">liongymsreekariyam@gmail.com</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Menu</h4>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#membership">Membership</a>
            </li>
            <li>
              <a href="#gallery">Gallery</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li>
              <a href="#services">Strength Training</a>
            </li>
            <li>
              <a href="#services">Cardio & Endurance</a>
            </li>
            <li>
              <a href="#services">Personal Training</a>
            </li>
            <li>
              <a href="#services">Nutrition Coaching</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Branches</h4>
          <ul>
            <li>
              <a href="#branches">Vattiyoorkavu</a>
            </li>
            <li>
              <a href="#branches">Sreekariyam</a>
            </li>
            <li>
              <a href="#branches">Mukkola</a>
            </li>
            <li>
              <a href="#branches">Vazhuthacaud</a>
            </li>
            <li>
              <a href="#branches">Kesavadasapuram</a>
            </li>
            <li>
              <a href="#branches">Poojappura</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 The Lion GYM. All rights reserved.</p>
        <p>Thiruvananthapuram, Kerala</p>
      </div>
    </footer>
  );
};

export default Footer;
