import React from "react";
import { motion } from "framer-motion";
import { FadeUp } from "./FadeUp";
import { SectionHeader } from "./SectionHeader";
import { news } from "../../data/labData";

const tagClass = {
  Funding: "tag-funding",
  Award: "tag-award",
  Launch: "tag-launch",
  Event: "tag-event",
  Publication: "tag-publication",
};

export const NewsSection = () => (
  <section id="news" className="section">
    <div className="container">
      <SectionHeader label="Updates" title="Group News" subtitle="Latest milestones, announcements, and developments from the lab." />
      <div className="news-list">
        {news.map((item, i) => (
          <FadeUp key={item.id} delay={i * 0.08}>
            <motion.div className="news-item" whileHover={{ x: 4 }}>
              <div className="news-item__left">
                <span className="news-item__date">{item.date}</span>
                <span className={`news-item__tag ${tagClass[item.tag] || ""}`}>{item.tag}</span>
              </div>
              <div>
                <h3 className="news-item__title">{item.title}</h3>
                <p className="news-item__excerpt">{item.excerpt}</p>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </div>
  </section>
);
