import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FadeUp } from "./FadeUp";
import { SectionHeader } from "./SectionHeader";
import { galleryItems } from "../../data/labData";

export const GallerySection = () => {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const cats = ["All", ...new Set(galleryItems.map((g) => g.category))];
  const filtered = filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <section id="gallery" className="section section--alt">
      <div className="container">
        <SectionHeader label="Visual" title="Gallery" subtitle="Moments from research, fieldwork, and life in the lab." />
        <FadeUp>
          <div className="gallery-filters">
            {cats.map((c) => (
              <button key={c} className={`gallery-filter ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)}>
                {c}
              </button>
            ))}
          </div>
        </FadeUp>
        <motion.div className="gallery-grid" layout>
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                className="gallery-item"
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                onClick={() => setLightbox(item)}
              >
                <img src={item.src} alt={item.caption} className="gallery-item__img" />
                <div className="gallery-item__overlay">
                  <p className="gallery-item__cap">{item.caption}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {lightbox && (
            <motion.div
              className="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightbox(null)}
            >
              <motion.div className="lightbox__content" initial={{ scale: 0.88 }} animate={{ scale: 1 }} exit={{ scale: 0.88 }} onClick={(e) => e.stopPropagation()}>
                <img src={lightbox.src} alt={lightbox.caption} />
                <p className="lightbox__cap">{lightbox.caption}</p>
                <button className="lightbox__close" onClick={() => setLightbox(null)}>✕</button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
