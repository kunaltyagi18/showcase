import { ArrowDown, ArrowUpRight } from "lucide-react";
import StudioHeroMedia from "./studio-hero-media";

export default function StudioHero() {
  return (
    <StudioHeroMedia>
      <div className="studio-hero__content">
        <h1 id="studio-hero-title" className="studio-hero__title font-display">
          <span className="studio-hero__line"><span>Where</span></span>{" "}
          <span className="studio-hero__line studio-hero__line--second"><em>spaces tell</em></span>{" "}
          <span className="studio-hero__line studio-hero__line--third"><span>stories.</span></span>
        </h1>
      </div>

      <a className="studio-hero__work eyebrow" href="#work">
        <span className="studio-hero__work-icon" aria-hidden="true">
          <ArrowDown size={19} strokeWidth={1.35} />
        </span>
        <span className="studio-hero__work-label">See our work</span>
      </a>

      <a className="studio-hero__cta" href="#contact">
        Start a project <ArrowUpRight aria-hidden="true" size={19} />
      </a>
    </StudioHeroMedia>
  );
}
