"use client";
import { projects } from "@/data/projects";
import Project from "../../common/projects/Project";
import { useState } from "react";
import { MoveLeft } from "lucide-react";
import VCardSection from "@/components/common/global/VCardSection";

const Portfolio = () => {
  const [showAll, setShowAll] = useState(false);
  const MAX = 4;
  return (
    <VCardSection title="portfolio">
      <div className="grid 2xl:grid-cols-2 mt-4 gap-8">
        {projects.slice(0, MAX).map((item, i) => (
          <Project key={i} idx={i} {...item} />
        ))}

        {showAll
          ? projects
              .slice(MAX)
              .map((item, i) => <Project key={i} idx={i + MAX} {...item} />)
          : ""}
      </div>

      {projects.length > MAX && !showAll ? (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="group mx-auto mt-8 flex items-center gap-2 text-xl uppercase text-[var(--text-tertiary)] hover:text-[var(--main)]"
        >
          Show All (+{projects.length - MAX})
          <MoveLeft size={16} aria-hidden="true" />
        </button>
      ) : null}
    </VCardSection>
  );
};

export default Portfolio;
