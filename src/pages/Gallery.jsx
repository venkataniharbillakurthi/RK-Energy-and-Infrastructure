import { galleryCategories, images } from "@/data/site";
import { PageHero } from "@/components/ui/SectionHeading";
import { Seo } from "@/components/Seo";

const samples = [
  { src: images.engineers, cat: "site", alt: "Illustrative project site works" },
  { src: images.cables, cat: "erection", alt: "Illustrative electrical erection" },
  { src: images.transmission, cat: "td", alt: "Illustrative transmission works" },
  { src: images.solar, cat: "solar", alt: "Illustrative solar installation" },
  { src: images.substation, cat: "equipment", alt: "Illustrative equipment" },
  { src: images.nightGrid, cat: "milestones", alt: "Illustrative energy systems" },
];

export function Gallery() {
  return (
    <>
      <Seo title="Gallery" description="Project and activity photography for RK Energy and Infrastructure." />
      <PageHero
        eyebrow="Gallery"
        title="Organised by project and activity, not generic photographs."
        copy="Approved RK Energy and Infrastructure photographs will replace these illustrative infrastructure images. Each image will carry project name, location, date, activity and source metadata."
      />
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-wrap gap-2">
          {galleryCategories.map((cat) => (
            <span key={cat.id} className="rounded-full border border-petal/20 px-3 py-1 text-xs text-petal-light">
              {cat.title}
            </span>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {samples.map((item) => (
            <figure key={item.alt} className="overflow-hidden rounded-2xl border border-white/10">
              <img src={item.src} alt={item.alt} className="h-64 w-full object-cover" />
              <figcaption className="bg-ink-soft px-4 py-3 text-xs text-steel">
                Illustrative image · {galleryCategories.find((c) => c.id === item.cat)?.title} · metadata pending
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
