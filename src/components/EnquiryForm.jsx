import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { company, enquiryTypes } from "@/data/site";
import { Button } from "@/components/ui/Button";

const defaultForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  organisation: "",
  location: "",
  type: "Electrical infrastructure",
  size: "",
  message: "",
};

export function EnquiryForm({ compact = false }) {
  const [params] = useSearchParams();
  const initialType = useMemo(() => {
    const map = {
      project: "Electrical infrastructure",
      partner: "Partnership / JV",
      careers: "Careers",
    };
    return map[params.get("type")] || "Electrical infrastructure";
  }, [params]);
  const [form, setForm] = useState({ ...defaultForm, type: initialType });
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const body = Object.entries(form)
      .map(([k, v]) => `${k}: ${v}`)
      .join("%0D%0A");
    window.location.href = `mailto:${company.email}?subject=Website enquiry from ${encodeURIComponent(form.name)}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-petal/25 bg-petal/10 p-8 text-center">
        <p className="font-display text-2xl text-white">Thank you</p>
        <p className="mt-2 text-sm text-steel">
          Your enquiry draft has been prepared for {company.email}. Our team will review the
          opportunity and connect with you regarding scope, execution and partnership possibilities.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none transition focus:border-petal";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
      <label className="grid gap-1.5 text-xs text-steel">
        Name *
        <input required name="name" value={form.name} onChange={onChange} className={field} />
      </label>
      <label className="grid gap-1.5 text-xs text-steel">
        Company
        <input name="company" value={form.company} onChange={onChange} className={field} />
      </label>
      <label className="grid gap-1.5 text-xs text-steel">
        Email *
        <input required type="email" name="email" value={form.email} onChange={onChange} className={field} />
      </label>
      <label className="grid gap-1.5 text-xs text-steel">
        Phone
        <input name="phone" value={form.phone} onChange={onChange} className={field} />
      </label>
      {!compact ? (
        <>
          <label className="grid gap-1.5 text-xs text-steel">
            Project / Organisation
            <input name="organisation" value={form.organisation} onChange={onChange} className={field} />
          </label>
          <label className="grid gap-1.5 text-xs text-steel">
            Project location
            <input name="location" value={form.location} onChange={onChange} className={field} />
          </label>
        </>
      ) : null}
      <label className="grid gap-1.5 text-xs text-steel">
        Type of requirement *
        <select name="type" value={form.type} onChange={onChange} className={field}>
          {enquiryTypes.map((type) => (
            <option key={type} value={type} className="bg-ink">
              {type}
            </option>
          ))}
        </select>
      </label>
      {!compact ? (
        <label className="grid gap-1.5 text-xs text-steel">
          Estimated project size
          <input name="size" value={form.size} onChange={onChange} className={field} />
        </label>
      ) : null}
      <label className="grid gap-1.5 text-xs text-steel md:col-span-2">
        Message *
        <textarea required name="message" rows={5} value={form.message} onChange={onChange} className={field} />
      </label>
      <label className="grid gap-1.5 text-xs text-steel md:col-span-2">
        Upload capability / tender / project document (optional)
        <input type="file" className="text-xs text-steel file:mr-3 file:rounded file:border-0 file:bg-petal/20 file:px-3 file:py-1.5 file:text-petal-light" />
      </label>
      <p className="md:col-span-2 text-xs text-steel">
        Submitting opens your email client so the message can be routed to the monitored company inbox.
        Official contact details will replace the placeholder address once confirmed.
      </p>
      <div className="md:col-span-2">
        <Button type="submit">Send enquiry</Button>
      </div>
    </form>
  );
}
