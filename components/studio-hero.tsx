import { ArrowDown, ArrowUpRight } from "lucide-react";
import StudioHeroMedia from "./studio-hero-media";

export default function StudioHero() {
  return (
    <section id="studio-hero" className="studio-hero" aria-labelledby="studio-hero-title">
      <div className="studio-hero__frame">
        <StudioHeroMedia />

        <div className="studio-hero__content">
          <h1 id="studio-hero-title" className="studio-hero__title font-display">
            <span className="studio-hero__line"><span>Where</span></span>{" "}
            <span className="studio-hero__line studio-hero__line--second"><em>spaces tell</em></span>{" "}
            <span className="studio-hero__line studio-hero__line--third"><span>stories.</span></span>
          </h1>
          <div className="studio-hero__support">
            <p className="studio-hero__intro eyebrow">Art consultancy for hospitality and corporate spaces</p>
            <p>From art strategy and curation to fabrication and installation, we bring a single story to spaces indoors and out.</p>
            <a className="studio-hero__cta" href="#contact">
              Start a project <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
        </div>

        <a className="studio-hero__work eyebrow" href="#work">
          <ArrowDown aria-hidden="true" size={15} /> See our work
        </a>
      </div>
    </section>
  );
}
