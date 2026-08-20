import { useEffect } from "react";
import { company } from "@/data/site";

export function Seo({
  title,
  description = company.summary,
}) {
  useEffect(() => {
    const full = title ? `${title} | ${company.name}` : company.name;
    document.title = full;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
  }, [title, description]);

  return null;
}
