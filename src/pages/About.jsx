import { company, values } from "@/data/site";
import { GlowCard } from "@/components/ui/GlowCard";
import { PageHero } from "@/components/ui/SectionHeading";
import { Seo } from "@/components/Seo";
import { images } from "@/data/site";

export function About() {
  return (
    <>
      <Seo title="About Us" description={company.story} />
      <PageHero eyebrow="About Us" title="Who we are, what we do and where we are going." copy={company.story} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-2">
        <GlowCard>
          <p className="text-xs tracking-[0.2em] text-petal-light uppercase">Vision</p>
          <p className="font-display mt-3 text-2xl text-white">{company.vision}</p>
        </GlowCard>
        <GlowCard>
          <p className="text-xs tracking-[0.2em] text-petal-light uppercase">Mission</p>
          <p className="font-display mt-3 text-2xl text-white">{company.mission}</p>
        </GlowCard>
      </section>
      <section className="border-y border-white/5 bg-ink-soft/50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl text-white">Our values</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {values.map((value) => (
              <GlowCard key={value.title}>
                <h3 className="font-display text-xl text-petal-light">{value.title}</h3>
                <p className="mt-2 text-sm text-steel">{value.text}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
        <img
          src={images.engineers}
          alt="Engineering team on an infrastructure site"
          className="h-[380px] w-full rounded-3xl object-cover"
        />
        <div>
          <h2 className="font-display text-3xl text-white">Leadership</h2>
          <p className="mt-3 text-steel">Founder</p>
          <p className="font-display mt-1 text-2xl text-petal-light">{company.founder}</p>
          <p className="mt-4 text-sm leading-relaxed text-steel">
            Promoter profile, technical team details, qualifications, experience and photographs will
            be added once approved. Statutory details — business form, registered office, GST and
            Udyam/MSME — will be inserted after company confirmation.
          </p>
        </div>
      </section>
    </>
  );
}
