import { company } from "@/data/site";
import { PageHero } from "@/components/ui/SectionHeading";
import { Seo } from "@/components/Seo";

export function Privacy() {
  return (
    <>
      <Seo title="Privacy Policy" />
      <PageHero eyebrow="Legal" title="Privacy Policy" copy={`How ${company.name} intends to handle enquiry data on this website.`} />
      <article className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-sm leading-relaxed text-steel">
        <p>
          This policy describes the information collected through the RK Energy and Infrastructure
          website, primarily names, contact details, organisation information and project messages
          submitted via enquiry forms.
        </p>
        <p>
          Enquiry data is used only to respond to project, partnership, career or general requests.
          It is not sold. Access is limited to authorised company personnel and service providers
          required to operate email routing, hosting and analytics.
        </p>
        <p>
          Forms may include optional document uploads. Do not send confidential tender material
          unless you are comfortable transmitting it by email. Official retention periods, a
          designated privacy contact and cookie/tracking notices will be finalised with legal
          review before public launch.
        </p>
        <p>Contact for privacy questions: {company.email}</p>
      </article>
    </>
  );
}

export function Terms() {
  return (
    <>
      <Seo title="Terms of Use" />
      <PageHero eyebrow="Legal" title="Terms of Use" />
      <article className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-sm leading-relaxed text-steel">
        <p>
          Content on this website is provided for general information about {company.name}. It does
          not constitute an offer, tender bid, performance guarantee or professional engineering
          certification.
        </p>
        <p>
          Service descriptions, opportunity lists and illustrative photographs may be updated as
          capabilities, certifications and approved project records are confirmed. Unverified
          project, client, financial or statutory claims are excluded by design.
        </p>
        <p>
          You may not copy the logo, brand petal colour treatment or site content for competing
          commercial use without written permission.
        </p>
      </article>
    </>
  );
}

export function Disclaimer() {
  return (
    <>
      <Seo title="Website Disclaimer" />
      <PageHero eyebrow="Legal" title="Website Disclaimer" />
      <article className="mx-auto max-w-3xl space-y-6 px-4 py-16 text-sm leading-relaxed text-steel">
        <p>
          Placeholder contact details, illustrative stock photography and development-opportunity
          cards are not representations of completed work, client relationships or licensed
          execution limits.
        </p>
        <p>
          All bracketed or “to be confirmed” items in the company brief must be approved by RK
          Energy and Infrastructure before they are treated as public claims.
        </p>
      </article>
    </>
  );
}
