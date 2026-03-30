import React from "react";
import "./App.css";
import {
  Nav,
  Hero,
  ResearcherSection,
  ProjectsSection,
  PeopleSection,
  PublicationsSection,
  FacilitiesSection,
  NewsSection,
  GallerySection,
  Footer,
} from "./components/sections/SiteSections";

export default function App() {
  return (
    <div>
      <Nav />
      <Hero />
      <div className="divider" />
      <ResearcherSection />
      <ProjectsSection />
      <PeopleSection />
      <PublicationsSection />
      <FacilitiesSection />
      <NewsSection />
      <GallerySection />
      <Footer />
    </div>
  );
}
