"use client";

import { motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import EditorialSectionHeader, { editorialMotion, editorialReveal } from "./editorial-section-header";

const materials = [
  { id: "stone", title: ["Natural Stone"], description: ["Timeless textures, sculptural", "forms and organic elegance."] },
  { id: "metal", title: ["Metal & Alloys"], description: ["Bold expressions through", "refined metallic craftsmanship."] },
  { id: "wood", title: ["Wood &", "Organic Materials"], description: ["Natural warmth that connects", "architecture with nature."] },
  { id: "glass", title: ["Glass & Resin"], description: ["Contemporary forms that", "explore light, depth and", "transparency."] },
  { id: "ceramic", title: ["Ceramic &", "Terracotta"], description: ["Earth-inspired textures", "with handcrafted character."] },
  { id: "mixed", title: ["Mixed Media"], description: ["Innovative material", "combinations for distinctive", "artistic experiences."] },
] as const;

type Material = (typeof materials)[number];

export default function MaterialsGallery() {
  const reduced = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [details, setDetails] = useState<Material | null>(null);
  const { ease, viewport, cardDuration, cardStagger } = editorialMotion;

  useEffect(() => {
    if (details && dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal();
  }, [details]);

  return (
    <section id="materials" className="studio-editorial materials-studio" aria-labelledby="materials-title">
      <div className="studio-editorial__inner">
        <EditorialSectionHeader
          id="materials-title"
          eyebrow="The Art of Materiality"
          title="Materials That"
          accent="Transform Spaces"
        >
          Every material tells a story. From the warmth of natural wood to the timeless elegance of stone, we bring textures, craftsmanship and artistic expression together to create extraordinary spaces.
        </EditorialSectionHeader>

        <ul className="materials-grid" aria-label="Material categories">
          {materials.map((material, index) => (
            <motion.li
              key={material.id}
              className="studio-editorial__tile materials-card"
              initial={reduced ? false : "hidden"}
              whileInView="visible"
              viewport={viewport}
              variants={editorialReveal}
              transition={{ duration: reduced ? 0 : cardDuration, delay: reduced ? 0 : (index % 3) * cardStagger, ease }}
              data-editorial-reveal
            >
              <div className="materials-artwork" data-material={material.id} aria-hidden="true" />
              <div className="materials-caption">
                <h3>{material.title.map((line) => <span key={line}>{line}{" "}</span>)}</h3>
                <p>{material.description.map((line) => <span key={line}>{line}{" "}</span>)}</p>
              </div>
              <button
                type="button"
                className="materials-card-button"
                aria-haspopup="dialog"
                aria-label={`Read more about ${material.title.join(" ")}`}
                onClick={() => setDetails(material)}
              />
            </motion.li>
          ))}
        </ul>
      </div>

      <dialog ref={dialogRef} className="materials-dialog" aria-labelledby="material-detail-title" onClose={() => setDetails(null)}>
        {details && (
          <div className="materials-dialog-panel">
            <div className="materials-dialog-art">
              <div className="materials-artwork" data-material={details.id} aria-hidden="true" />
              <form method="dialog">
                <button type="submit" className="materials-dialog-close" aria-label="Close material details"><X size={20} aria-hidden="true" /></button>
              </form>
            </div>
            <div className="materials-dialog-copy">
              <h3 id="material-detail-title" className="font-display">{details.title.join(" ")}</h3>
              <p>{details.description.join(" ")}</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
