import React from "react";
import { labInfo, navLinks } from "../../data/labData";

export const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer__top">
        <div>
          <p className="footer__brand-name">{labInfo.fullName}</p>
          <p className="footer__brand-uni">{labInfo.university} · {labInfo.department}</p>
          <p className="footer__brand-desc">{labInfo.description}</p>
        </div>
        <div>
          <p className="footer__col-title">Quick Links</p>
          <div className="footer__links">
            {navLinks.slice(1).map((l) => (
              <button key={l.id} className="footer__link" onClick={() => document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" })}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="footer__col-title">Contact</p>
          <p className="footer__contact-item">📧 {labInfo.email}</p>
          <p className="footer__contact-item">📍 {labInfo.location}</p>
        </div>
      </div>
    </div>
    <div className="footer__bottom-bar">
      <p>© 2025 {labInfo.name} · Arizona State University. All rights reserved.</p>
    </div>
  </footer>
);
