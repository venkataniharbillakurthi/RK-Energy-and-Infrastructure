import { businessOpportunities, partnerAudiences } from "@/data/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { GlowCard } from "@/components/ui/GlowCard";
import { PageHero } from "@/components/ui/SectionHeading";
import { Seo } from "@/components/Seo";

export function Partners() {
  return (
    <>
      <Seo
        title="Partners & Business Development"
        description="Work with utilities, EPC contractors, developers and technology partners."
      />
      <PageHero
        eyebrow="Partners"
        title="A lead-generation platform for projects and partnerships."
        copy="Have an upcoming electrical, renewable-energy or infrastructure project? Share your requirements. Our team will review the opportunity and connect with you regarding scope, execution and partnership possibilities."
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="font-display text-3xl text-white">Who we work with</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {partnerAudiences.map((item) => (
            <GlowCard key={item}>
              <p className="text-silver">{item}</p>
            </GlowCard>
          ))}
        </div>
        <h2 className="font-display mt-16 text-3xl text-white">Business opportunities</h2>
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {businessOpportunities.map((item) => (
            <div key={item} className="rounded-xl border border-white/10 px-4 py-4 text-sm text-silver">
              {item}
            </div>
          ))}
        </div>
      </section>
      <section className="border-t border-white/5 bg-ink-soft/50 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display mb-8 text-3xl text-white">Business enquiry</h2>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
