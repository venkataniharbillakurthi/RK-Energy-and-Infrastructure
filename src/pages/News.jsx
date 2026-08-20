import { newsCategories, newsItems } from "@/data/site";
import { GlowCard } from "@/components/ui/GlowCard";
import { PageHero } from "@/components/ui/SectionHeading";
import { Seo } from "@/components/Seo";

export function News() {
  return (
    <>
      <Seo
        title="News & Updates"
        description="Project milestones, partnerships, technology developments and company updates."
      />
      <PageHero
        eyebrow="News"
        title="Keep the website active and credible."
        copy="Project milestones, new business initiatives, technology developments, partnerships, tender announcements where publishable, and company updates."
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-wrap gap-2">
          {newsCategories.map((cat) => (
            <span key={cat} className="rounded-full border border-white/10 px-3 py-1 text-xs text-steel">
              {cat}
            </span>
          ))}
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {newsItems.map((item) => (
            <GlowCard key={item.title}>
              <p className="text-xs tracking-[0.16em] text-petal-light uppercase">
                {item.category} · {item.date}
              </p>
              <h2 className="font-display mt-3 text-xl text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-steel">{item.excerpt}</p>
            </GlowCard>
          ))}
        </div>
      </section>
    </>
  );
}
