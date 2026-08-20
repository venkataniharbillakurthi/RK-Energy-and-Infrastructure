import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, ShieldCheck, Zap, Workflow } from "lucide-react";
import { PetalMark, PetalSwoosh } from "@/components/ui/PetalSwoosh";
import { capabilities, company, ctas, images, whyUs } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { GlowCard } from "@/components/ui/GlowCard";
import { GridBackground, Spotlight } from "@/components/ui/Spotlight";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Seo } from "@/components/Seo";

const headline = company.tagline.split(" ");

export function Home() {
  return (
    <>
      <Seo title="Home" />
      <section className="relative overflow-hidden">
        <GridBackground />
        <Spotlight />
        <div className="absolute inset-y-0 left-0 w-px bg-neutral-800/80">
          <div className="absolute top-24 h-40 w-px bg-gradient-to-b from-transparent via-petal to-transparent" />
        </div>
        <div className="absolute inset-y-0 right-0 w-px bg-neutral-800/80">
          <div className="absolute top-40 h-40 w-px bg-gradient-to-b from-transparent via-navy to-transparent" />
        </div>
        <PetalSwoosh className="pointer-events-none absolute -top-8 right-[-8%] w-[38rem] opacity-25" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pt-32 pb-16 md:pt-40 md:pb-24">
          <motion.img
            src="/logo.png"
            alt={`${company.name} logo`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8 h-28 w-28 rounded-full object-cover petal-glow md:h-36 md:w-36"
          />
          <p className="mb-4 text-xs tracking-[0.28em] text-petal-light uppercase">
            Engineering · Energy · Infrastructure
          </p>
          <h1 className="font-display max-w-5xl text-center text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
            {headline.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                initial={{ opacity: 0, filter: "blur(8px)", y: 12 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 0.35, delay: 0.12 * index, ease: "easeInOut" }}
                className={`mr-3 inline-block ${word === "Progress." ? "gold-text" : ""}`}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-6 max-w-2xl text-center text-base leading-relaxed text-steel md:text-lg"
          >
            {company.summary}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button to="/services">Our Services</Button>
            <Button to="/projects" variant="ghost">
              Our Projects
            </Button>
            <Button to="/contact" variant="navy">
              Contact Us
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="relative z-10 mt-16 w-full rounded-3xl border border-petal/20 bg-white/5 p-3 shadow-[0_0_80px_rgba(201,162,39,0.08)]"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                src={images.hero}
                alt="High-voltage transmission infrastructure at dusk"
                className="aspect-[16/8] w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-white/5 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(201,162,39,0.10),transparent_52%),radial-gradient(ellipse_at_right,rgba(27,79,134,0.16),transparent_48%)]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(201,162,39,0.07) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(201,162,39,0.07) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse 70% 80% at 80% 50%, black 10%, transparent 75%)",
          }}
        />
        <PetalSwoosh
          id="aboutPetal"
          className="pointer-events-none absolute -left-24 top-10 w-[28rem] rotate-[-18deg] opacity-15"
        />

        <div className="relative mx-auto max-w-7xl px-4">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-[1.75rem] border border-petal/25 lg:col-span-5"
            >
              <img
                src={images.engineers}
                alt="Engineering team reviewing infrastructure works on site"
                className="h-full min-h-[420px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-petal to-transparent" />
              <div className="absolute right-5 top-5 rounded-full border border-petal/30 bg-ink/70 p-2 backdrop-blur-md">
                <img src="/logo.png" alt="" className="h-12 w-12 rounded-full object-cover" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p className="text-[11px] tracking-[0.22em] text-petal-light uppercase">
                  Founder · {company.founder}
                </p>
                <p className="font-display mt-2 text-2xl text-white">{company.name}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="flex flex-col justify-center lg:col-span-7"
            >
              <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-petal/30 bg-petal/10 px-3 py-1 text-xs font-medium tracking-[0.18em] text-petal-light uppercase">
                <PetalMark className="h-3.5 w-3.5" />
                About the company
              </div>
              <h2 className="font-display max-w-xl text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                Built for India’s energy and{" "}
                <span className="gold-text">electrical-infrastructure</span> ecosystem.
              </h2>
              <div className="mt-5 h-px w-24 bg-gradient-to-r from-petal via-petal-light to-transparent" />
              <p className="mt-5 max-w-xl text-base leading-relaxed text-steel md:text-lg">
                {company.about}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-steel/90">
                {company.story}
              </p>
              <div className="mt-7">
                <Button to="/about" variant="ghost" className="border-petal/50">
                  Read our story <ArrowUpRight size={16} />
                </Button>
              </div>

              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: ShieldCheck,
                    label: "Safety-first execution",
                    text: "Discipline on every project site.",
                  },
                  {
                    icon: Workflow,
                    label: "Dependable delivery",
                    text: "Quality, coordination and timelines.",
                  },
                  {
                    icon: Zap,
                    label: "Future-ready energy",
                    text: "Renewables, grids and new tech.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.12 * i }}
                    className="group relative overflow-hidden rounded-2xl border border-petal/20 bg-ink/55 p-4 backdrop-blur-md"
                  >
                    <div className="absolute -right-6 -top-6 size-20 rounded-full bg-petal/10 blur-2xl transition-opacity group-hover:opacity-100" />
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-petal/25 bg-gradient-to-br from-petal/20 to-navy/30">
                      <item.icon className="h-5 w-5 text-petal-light" />
                    </div>
                    <p className="font-display relative mt-4 text-[15px] leading-snug text-white">
                      {item.label}
                    </p>
                    <p className="relative mt-1.5 text-xs leading-relaxed text-steel">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-ink-soft/60 py-20">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeading
            eyebrow="Capabilities"
            title="Core capability strip"
            copy="A professional, engineering-led platform across electrical networks, renewables and EPC execution."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {capabilities.map((item, i) => (
              <GlowCard key={item.title}>
                <p className="text-xs tracking-[0.2em] text-petal-light uppercase">0{i + 1}</p>
                <h3 className="font-display mt-3 text-xl text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steel">{item.description}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img
            src={images.solar}
            alt="Solar installation illustrating renewable-energy capability"
            className="h-[420px] w-full rounded-3xl object-cover"
          />
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why RK"
              title="Why RK Energy and Infrastructure"
            />
            <ul className="mt-8 space-y-4">
              {whyUs.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-relaxed text-silver">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-petal" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={ctas.capabilities.to}>{ctas.capabilities.label}</Button>
              <Button to={ctas.partner.to} variant="ghost">
                {ctas.partner.label}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/5 py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(27,79,134,0.25),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(201,162,39,0.15),transparent_40%)]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-display text-3xl text-white md:text-5xl">Have a project in motion?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-steel">
            Share electrical, renewable-energy or infrastructure requirements. Our team will review
            the opportunity and connect on scope, execution and partnership possibilities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/contact?type=project">
              {ctas.project.label} <ArrowRight size={16} />
            </Button>
            <Button to="/contact" variant="ghost">
              {ctas.contact.label}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
