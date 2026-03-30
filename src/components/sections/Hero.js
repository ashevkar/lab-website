import React from "react";
import { motion } from "framer-motion";
import { labInfo } from "../../data/labData";

export const Hero = () => (
  <section id="home" className="hero">
    <div className="hero__content">
      <motion.div
        className="hero__badge"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Arizona State University · School of Complex Adaptive Systems
      </motion.div>
      <motion.h1
        className="hero__title"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {labInfo.fullName.split("&")[0]}&amp;<br />
        <span>{labInfo.fullName.split("&")[1]}</span>
      </motion.h1>
      <motion.p
        className="hero__tagline"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
      >
        {labInfo.tagline}
      </motion.p>
      <motion.div
        className="hero__cta"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <button
          className="btn btn--gold"
          onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
        >
          Explore Research
        </button>
        <button
          className="btn btn--outline"
          onClick={() => document.getElementById("people")?.scrollIntoView({ behavior: "smooth" })}
        >
          Meet the Team
        </button>
      </motion.div>
      <motion.div
        className="hero__stats"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        {[
          ["6+", "Active Projects"],
          ["15+", "Publications"],
          ["6", "Researchers"],
          ["20+", "Years of Research"],
        ].map(([n, l]) => (
          <div className="hero__stat" key={l}>
            <span className="hero__stat-num">{n}</span>
            <span className="hero__stat-label">{l}</span>
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);
