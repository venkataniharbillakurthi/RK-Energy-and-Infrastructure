import { company } from "@/data/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero } from "@/components/ui/SectionHeading";
import { Seo } from "@/components/Seo";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        description="Enquiries relating to electrical infrastructure, EPC, renewable energy and partnerships."
      />
      <PageHero
        eyebrow="Contact"
        title="Let’s discuss your next energy or infrastructure project."
        copy="RK Energy and Infrastructure welcomes enquiries relating to electrical infrastructure, EPC execution, renewable energy, project partnerships and technology initiatives."
      />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[0.9fr_1.2fr]">
        <div className="space-y-4">
          {[
            { icon: MapPin, label: "Address", value: company.address },
            { icon: Mail, label: "Email", value: company.email },
            { icon: Phone, label: "Phone / WhatsApp", value: company.phone },
            { icon: Clock, label: "Business hours", value: company.hours },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <item.icon className="h-4 w-4 text-petal" />
              <p className="mt-3 text-xs tracking-[0.18em] text-petal-light uppercase">{item.label}</p>
              <p className="mt-1 text-sm text-silver">{item.value}</p>
            </div>
          ))}
          <p className="text-xs text-steel">
            Google Maps embed will be added after the registered / business address is confirmed.
          </p>
        </div>
        <div className="rounded-3xl border border-petal/20 bg-ink-soft p-6 md:p-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
