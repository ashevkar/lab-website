import React from "react";
import { motion } from "framer-motion";
import { FadeUp } from "./FadeUp";
import { SectionHeader } from "./SectionHeader";
import { publications } from "../../data/labData";

export const PublicationsSection = () => {
  const years = [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <section id="publications" className="section">
      <div className="container">
        <SectionHeader label="Output" title="Publications" subtitle="Peer-reviewed research advancing the science of disease dynamics and complex systems." />
        {years.map((year) => (
          <div className="pub-year-group" key={year}>
            <FadeUp>
              <div className="pub-year">{year}</div>
            </FadeUp>
            {publications.filter((p) => p.year === year).map((pub, i) => (
              <FadeUp key={pub.id} delay={i * 0.07}>
                <motion.div className="pub-item" whileHover={{ x: 4 }}>
                  <div className="pub-item__type">{pub.type}</div>
                  <div>
                    <p className="pub-item__title">{pub.title}</p>
                    <p className="pub-item__authors">{pub.authors}</p>
                    <p className="pub-item__journal">{pub.journal}</p>
                    <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noreferrer" className="pub-item__doi">
                      DOI: {pub.doi} →
                    </a>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
