import { futureReady, images, renewableAreas } from "@/data/site";
import { GlowCard } from "@/components/ui/GlowCard";
import { PageHero } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Seo } from "@/components/Seo";

export function Renewable() {
  return (
    <>
      <Seo
        title="Renewable Energy & Innovation"
        description="Solar, storage, hybrid systems and future-ready energy infrastructure."
      />
      <PageHero
        eyebrow="Renewable Energy"
        title="Positioned for India's energy transition."
        copy="RK Energy and Infrastructure intends to participate in opportunities created by India's transition toward renewable and flexible energy infrastructure."
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2">
        <img
          src={images.wind}
          alt="Wind turbines representing renewable-energy development"
          className="h-[420px] w-full rounded-3xl object-cover"
        />
        <div>
          <h2 className="font-display text-3xl text-white">Areas of interest</h2>
          <ul className="mt-6 space-y-3">
            {renewableAreas.map((item) => (
              <li key={item} className="rounded-xl border border-petal/15 bg-petal/5 px-4 py-3 text-sm text-silver">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-y border-white/5 bg-ink-soft/50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl text-white">Technology & analytics</h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-steel">
            The company can present interest in engineering analysis, energy optimization, scheduling
            and digital energy-management solutions where these capabilities are formally offered by
            RK Energy and Infrastructure.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {futureReady.map((item) => (
              <GlowCard key={item}>
                <p className="font-display text-lg text-petal-light">{item}</p>
              </GlowCard>
            ))}
          </div>
          <div className="mt-10">
            <Button to="/partners">Partner on a renewable initiative</Button>
          </div>
        </div>
      </section>
    </>
  );
}
