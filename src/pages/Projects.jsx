import { useState } from "react";
import { projectStages } from "@/data/site";
import { GlowCard } from "@/components/ui/GlowCard";
import { PageHero } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { Seo } from "@/components/Seo";

export function Projects() {
  const [active, setActive] = useState("upcoming");
  const stage = projectStages.find((s) => s.id === active);

  return (
    <>
      <Seo
        title="Projects"
        description="Completed, ongoing and upcoming electrical and renewable-energy infrastructure opportunities."
      />
      <PageHero
        eyebrow="Projects"
        title="Demonstrate capability without overstating experience."
        copy="Projects are organised into Completed, Ongoing and Upcoming / Development Opportunities. Client names, values, capacities and photographs are published only when verified and permitted."
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-wrap gap-2">
          {projectStages.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm",
                active === item.id
                  ? "border-petal bg-petal/15 text-petal-light"
                  : "border-white/10 text-steel hover:text-white"
              )}
            >
              {item.title}
            </button>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-sm text-steel">{stage.note}</p>
        {stage.items.length ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {stage.items.map((project) => (
              <GlowCard key={project.name}>
                <p className="text-xs tracking-[0.18em] text-petal-light uppercase">{project.status}</p>
                <h3 className="font-display mt-3 text-xl text-white">{project.name}</h3>
                <p className="mt-2 text-sm text-steel">{project.type}</p>
                <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-steel">
                  <div>
                    Location
                    <p className="text-silver">To be confirmed</p>
                  </div>
                  <div>
                    Client / Partner
                    <p className="text-silver">To be confirmed</p>
                  </div>
                </dl>
              </GlowCard>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-petal/25 p-10 text-center text-sm text-steel">
            Verified project cards — name, location, client, type, technical scope, capacity/voltage,
            status, year and photographs — will appear here after approval.
          </div>
        )}
      </section>
    </>
  );
}
