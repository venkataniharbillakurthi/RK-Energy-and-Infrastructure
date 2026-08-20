import { serviceGroups } from "@/data/site";
import { GlowCard } from "@/components/ui/GlowCard";
import { PageHero } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Seo } from "@/components/Seo";

export function Services() {
  return (
    <>
      <Seo
        title="Our Services"
        description="Electrical infrastructure, transmission, solar EPC support, RDSS opportunities and energy technology."
      />
      <PageHero
        eyebrow="Our Services"
        title="The main commercial capability page."
        copy="Engineering and execution across electrical networks, utility infrastructure and renewable-energy opportunities. Final service list, certifications, equipment list and execution limits will be confirmed before publication."
      />
      <section className="mx-auto max-w-7xl space-y-6 px-4 py-16">
        {serviceGroups.map((group) => (
          <GlowCard key={group.slug} className="p-0">
            <div className="grid gap-6 p-2 md:grid-cols-[1.1fr_1.4fr] md:p-4">
              <div>
                <h2 className="font-display text-2xl text-white">{group.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-steel">{group.intro}</p>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-lg border border-white/5 bg-white/5 px-3 py-3 text-sm text-silver">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </GlowCard>
        ))}
        <div className="pt-6 text-center">
          <Button to="/contact?type=project">Discuss a Project</Button>
        </div>
      </section>
    </>
  );
}
