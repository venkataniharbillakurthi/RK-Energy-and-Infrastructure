import { Link } from "react-router-dom";
import { company, navLinks } from "@/data/site";
import { PetalSwoosh } from "@/components/ui/PetalSwoosh";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink">
      <PetalSwoosh className="pointer-events-none absolute -right-16 -bottom-8 w-80 opacity-20" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3">
            <img src="/logo.png" alt="" className="h-14 w-14 rounded-full object-cover" />
            <span className="font-display text-lg font-semibold text-white">{company.name}</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-steel">{company.about}</p>
          <p className="mt-4 text-sm text-silver">
            {company.email}
            <span className="mx-2 text-petal">·</span>
            {company.phone}
          </p>
        </div>
        <div>
          <p className="text-xs tracking-[0.2em] text-petal-light uppercase">Explore</p>
          <div className="mt-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="text-sm text-steel hover:text-petal-light">
                {link.label}
              </Link>
            ))}
            <Link to="/gallery" className="text-sm text-steel hover:text-petal-light">
              Gallery
            </Link>
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.2em] text-petal-light uppercase">Legal</p>
          <div className="mt-4 flex flex-col gap-2 text-sm text-steel">
            <Link to="/privacy" className="hover:text-petal-light">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-petal-light">
              Terms of Use
            </Link>
            <Link to="/disclaimer" className="hover:text-petal-light">
              Website Disclaimer
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-steel">
        © 2026 {company.name}. All rights reserved.
      </div>
    </footer>
  );
}
