import React from "react";
import { motion } from "framer-motion";
import { FadeUp } from "./FadeUp";
import { SectionHeader } from "./SectionHeader";
import { facilities } from "../../data/labData";

const IconSvg = ({ name }) => {
  const svgs = {
    server: <><rect x="2" y="3" width="20" height="6" rx="1"/><rect x="2" y="12" width="20" height="6" rx="1"/><circle cx="6" cy="6" r="1" fill="currentColor"/><circle cx="6" cy="15" r="1" fill="currentColor"/></>,
    network: <><circle cx="12" cy="12" r="3"/><circle cx="3" cy="6" r="2"/><circle cx="21" cy="6" r="2"/><circle cx="3" cy="18" r="2"/><circle cx="21" cy="18" r="2"/><line x1="12" y1="9" x2="4.5" y2="7"/><line x1="12" y1="9" x2="19.5" y2="7"/><line x1="12" y1="15" x2="4.5" y2="17"/><line x1="12" y1="15" x2="19.5" y2="17"/></>,
    cpu: <><rect x="5" y="5" width="14" height="14" rx="1"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="2" x2="9" y2="5"/><line x1="15" y1="2" x2="15" y2="5"/><line x1="9" y1="19" x2="9" y2="22"/><line x1="15" y1="19" x2="15" y2="22"/><line x1="2" y1="9" x2="5" y2="9"/><line x1="2" y1="15" x2="5" y2="15"/><line x1="19" y1="9" x2="22" y2="9"/><line x1="19" y1="15" x2="22" y2="15"/></>,
    database: <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></>,
    monitor: <><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></>,
    globe: <><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{svgs[name]}</svg>;
};

export const FacilitiesSection = () => (
  <section id="facilities" className="section section--maroon">
    <div className="container">
      <SectionHeader label="Infrastructure" title="Facilities & Equipment" subtitle="State-of-the-art computational and field resources powering our research." />
      <div className="facilities-grid">
        {facilities.map((f, i) => (
          <FadeUp key={f.id} delay={i * 0.08}>
            <motion.div className="facility-card" whileHover={{ y: -4 }}>
              <div className="facility-card__icon"><IconSvg name={f.icon} /></div>
              <span className="facility-card__cat">{f.category}</span>
              <h3 className="facility-card__name">{f.name}</h3>
              <p className="facility-card__desc">{f.description}</p>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </div>
  </section>
);
