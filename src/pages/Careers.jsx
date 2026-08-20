import { careerOpenings } from "@/data/site";
import { GlowCard } from "@/components/ui/GlowCard";
import { PageHero } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Seo } from "@/components/Seo";

export function Careers() {
  return (
    <>
      <Seo
        title="Careers"
        description="Engineering, site execution, project management and business-development opportunities."
      />
      <PageHero
        eyebrow="Careers"
        title="Build electrical and energy infrastructure with us."
        copy="A simple careers page for engineering, site execution, project management, electrical and business-development opportunities. Role details will be confirmed before any public hiring campaign."
      />
      <section className="mx-auto max-w-7xl space-y-4 px-4 py-16">
        {careerOpenings.map((job) => (
          <GlowCard key={job.role}>
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-2xl text-white">{job.role}</h2>
                <p className="mt-2 text-sm text-steel">
                  {job.location} · {job.experience}
                </p>
                <p className="mt-1 text-sm text-silver">{job.qualification}</p>
              </div>
              <Button to="/contact?type=careers">Apply / upload CV</Button>
            </div>
          </GlowCard>
        ))}
      </section>
    </>
  );
}
