import React from "react";
import { motion } from "framer-motion";
import { FadeUp } from "./FadeUp";
import { SectionHeader } from "./SectionHeader";
import { people } from "../../data/labData";

export const PeopleSection = () => {
  const groups = [
    { level: "Faculty", label: "Faculties" },
    { level: "Postdoc", label: "Postdoctoral Researchers" },
    { level: "Graduate", label: "Graduate Students" },
    { level: "Volunteer", label: "Volunteers & Collaborators" },
  ];

  return (
    <section id="people" className="section section--alt">
      <div className="container">
        <SectionHeader label="Team" title="People" subtitle="A diverse, interdisciplinary team united by curiosity and scientific rigor." />
        {groups.map((g) => {
          const members = people.filter((p) => p.level === g.level);
          if (!members.length) return null;
          return (
            <div className="people-group" key={g.level}>
              <FadeUp>
                <div className="people-group-title">{g.label}</div>
              </FadeUp>
              <div className="people-grid">
                {members.map((person, i) => (
                  <FadeUp key={person.id} delay={i * 0.08}>
                    <motion.div className="person-card" whileHover={{ y: -3 }}>
                      <div className="person-card__img-wrap">
                        <img src={person.image} alt={person.name} className="person-card__img" />
                      </div>
                      <div className="person-card__body">
                        <h4 className="person-card__name">{person.name}</h4>
                        <p className="person-card__role">{person.role}</p>
                        <p className="person-card__bio">{person.bio}</p>
                        <div className="tag-list">{person.research.map((r) => <span className="tag" key={r}>{r}</span>)}</div>
                      </div>
                    </motion.div>
                  </FadeUp>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
