"use client";
import { useRef, useState } from "react";
import { covers, site, waLink } from "@/lib/site";
import { quote, usePicked } from "@/lib/quote";
import { Btn, BtnButton } from "./Btn";

type Errs = Partial<Record<"name" | "phone", string>>;

/* Static site, so no server: sending opens WhatsApp with every detail filled in (email as a fallback).
   Nothing is stored. */
export function ContactForm() {
  const picked = usePicked();
  const [errs, setErrs] = useState<Errs>({});
  const [done, setDone] = useState<{ wa: string; mail: string; first: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const check = (f: FormData): Errs => {
    const e: Errs = {};
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").replace(/\D/g, "");
    if (name.length < 2) e.name = "Enter your name.";
    if (phone.length < 10 || phone.length > 13) e.phone = phone ? "Check the number. It needs at least 10 digits." : "Enter a phone number so we can call you back.";
    return e;
  };

  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const e = check(f);
    setErrs(e);
    if (Object.keys(e).length) {
      ev.currentTarget.querySelector<HTMLInputElement>(`[name=${Object.keys(e)[0]}]`)?.focus();
      return;
    }
    const names = covers.filter((c) => picked.includes(c.id)).map((c) => c.name);
    const opt = (k: string, label: string) => { const v = String(f.get(k) || "").trim(); return v ? `${label}: ${v}` : ""; };
    const lines = [
      `Name: ${String(f.get("name")).trim()}`,
      `Phone: ${String(f.get("phone")).trim()}`,
      opt("business", "Business"),
      opt("city", "City"),
      names.length ? `Covers: ${names.join(", ")}` : "",
      opt("message", "Note"),
    ].filter(Boolean);
    const text = ["Hello Jewellery Insure, I'd like a quote.", "", ...lines].join("\n");
    const wa = waLink(text);
    const mail = `mailto:${site.email}?subject=${encodeURIComponent("Quote request: Jewellers Block Policy")}&body=${encodeURIComponent(text)}`;
    window.open(wa, "_blank", "noopener");
    setDone({ wa, mail, first: String(f.get("name")).trim().split(" ")[0] });
  };

  const clear = (k: keyof Errs) => errs[k] && setErrs({ ...errs, [k]: undefined });

  if (done) {
    return (
      <div className="form done" tabIndex={-1} ref={(el) => el?.focus()}>
        <p className="form-title">Thanks, {done.first}.</p>
        <p>WhatsApp should have opened with your details filled in. Press send there and Harsh&apos;s team will reply. If it didn&apos;t open, use one of these:</p>
        <div className="form-acts">
          <Btn href={done.wa} target="_blank" rel="noopener" label="Open WhatsApp" hover="Send it" />
          <a className="txt" href={done.mail}>Email it instead</a>
          <button type="button" className="txt" onClick={() => { setDone(null); quote.clear(); }}>Start again</button>
        </div>
      </div>
    );
  }

  return (
    <form className="form" ref={form} onSubmit={submit} noValidate>
      <div className="f">
        <label htmlFor="c-name">Your name</label>
        <input id="c-name" name="name" autoComplete="name" aria-invalid={!!errs.name} aria-describedby={errs.name ? "e-name" : undefined} onInput={() => clear("name")} />
        {errs.name && <p className="err" id="e-name">{errs.name}</p>}
      </div>
      <div className="f">
        <label htmlFor="c-phone">Phone</label>
        <input id="c-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errs.phone} aria-describedby={errs.phone ? "e-phone" : undefined} onInput={() => clear("phone")} />
        {errs.phone && <p className="err" id="e-phone">{errs.phone}</p>}
      </div>
      <div className="f">
        <label htmlFor="c-biz">Shop or business <em>optional</em></label>
        <input id="c-biz" name="business" autoComplete="organization" />
      </div>
      <div className="f">
        <label htmlFor="c-city">City <em>optional</em></label>
        <input id="c-city" name="city" autoComplete="address-level2" placeholder="Rajkot" />
      </div>
      <fieldset className="f full">
        <legend>What should the policy cover? <em>pick any</em></legend>
        <div className="picks">
          {covers.map((c) => (
            <label key={c.id}>
              <input type="checkbox" checked={picked.includes(c.id)} onChange={() => quote.toggle(c.id)} />
              <span>{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="f full">
        <label htmlFor="c-msg">Anything else? <em>optional</em></label>
        <textarea id="c-msg" name="message" rows={3} placeholder="Approximate stock value, number of branches, how you send parcels..." />
      </div>
      <div className="form-send">
        <BtnButton type="submit" label="Send on WhatsApp" hover="Opens WhatsApp" />
        <p>Nothing is stored on this site. Your details go straight to our team on WhatsApp, or by email if you prefer.</p>
      </div>
    </form>
  );
}
