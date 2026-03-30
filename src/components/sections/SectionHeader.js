import React from "react";
import { FadeUp } from "./FadeUp";

export const SectionHeader = ({ label, title, subtitle, center = false }) => (
  <FadeUp className="section-header" style={center ? { textAlign: "center" } : {}}>
    <span className="section-label">{label}</span>
    <h2 className="section-title">{title}</h2>
    {subtitle && <p className="section-subtitle">{subtitle}</p>}
  </FadeUp>
);
