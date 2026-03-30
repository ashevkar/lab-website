import React from "react";
import { FadeUp } from "./FadeUp";
import { SectionHeader } from "./SectionHeader";
import { researcher } from "../../data/labData";

export const ResearcherSection = () => (
  <section id="researcher" className="section section--alt">
    <div className="container">
      <SectionHeader label="Principal Investigator" title="The Researcher" />
      <div className="researcher-grid">
        <FadeUp>
          <div className="researcher-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&q=80"
              alt={researcher.name}
              className="researcher-img"
            />
          </div>
        </FadeUp>
        <FadeUp delay={0.12}>
          <div>
            <h3 className="researcher-name">{researcher.name}</h3>
            <p className="researcher-role">{researcher.title}</p>
            <p className="researcher-bio">{researcher.bio}</p>
            <div className="researcher-block">
              <h4>Areas of Expertise</h4>
              <div className="tag-list">
                {researcher.expertise.map((e) => (
                  <span className="tag" key={e}>{e}</span>
                ))}
              </div>
            </div>
            <div className="researcher-block">
              <h4>Education</h4>
              {researcher.education.map((ed) => (
                <div className="researcher-edu" key={ed.degree}>
                  <strong>{ed.degree}</strong>
                  <span>{ed.school} · {ed.year}</span>
                </div>
              ))}
            </div>
            <div className="researcher-block">
              <h4>Awards & Recognition</h4>
              {researcher.awards.map((a) => (
                <div className="award-item" key={a}>
                  <div className="award-dot" />
                  {a}
                </div>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </div>
  </section>
);
