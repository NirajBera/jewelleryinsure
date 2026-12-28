"use client";
import { useRef, useState } from "react";
import { site, waLink } from "@/lib/site";
import { fill } from "@/lib/lang";
import type { Content } from "@/lib/content/types";
import { Btn, BtnButton } from "./Btn";
import { Select } from "./Select";

type Errs = Partial<Record<"name" | "phone", string>>;

/* Static site, so no server: sending opens WhatsApp with every detail filled in (email as a fallback).
   Nothing is stored. The message is written in the page's language. */
export function ContactForm({ text: t, opensWa }: { text: Content["form"]; opensWa: string }) {
  const [errs, setErrs] = useState<Errs>({});
  const [done, setDone] = useState<{ wa: string; mail: string; first: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const check = (f: FormData): Errs => {
    const e: Errs = {};
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").replace(/\D/g, "");
    if (name.length < 2) e.name = t.errName;
    if (phone.length < 10 || phone.length > 13) e.phone = phone ? t.errPhoneShort : t.errPhone;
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
    const names = f.getAll("policy").map(String);
    const opt = (k: string, label: string) => { const v = String(f.get(k) || "").trim(); return v ? `${label}: ${v}` : ""; };
    const lines = [
      `${t.labels.name}: ${String(f.get("name")).trim()}`,
      `${t.labels.phone}: ${String(f.get("phone")).trim()}`,
      opt("business", t.labels.business),
      opt("city", t.labels.city),
      opt("need", t.labels.need),
      names.length ? `${t.labels.covers}: ${names.join(", ")}` : "",
      opt("message", t.labels.note),
    ].filter(Boolean);
    const text = [t.msgIntro, "", ...lines].join("\n");
    const wa = waLink(text);
    const mail = `mailto:${site.email}?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(text)}`;
    window.open(wa, "_blank", "noopener");
    setDone({ wa, mail, first: String(f.get("name")).trim().split(" ")[0] });
  };

  const clear = (k: keyof Errs) => errs[k] && setErrs({ ...errs, [k]: undefined });

  if (done) {
    return (
      <div className="form done" tabIndex={-1} ref={(el) => el?.focus()}>
        <p className="form-title">{fill(t.thanks, { name: done.first })}</p>
        <p>{t.doneText}</p>
        <div className="form-acts">
          <Btn href={done.wa} target="_blank" rel="noopener" label={t.openWa} hover={t.sendIt} />
          <a className="txt" href={done.mail}>{t.emailInstead}</a>
          <button type="button" className="txt" onClick={() => setDone(null)}>{t.again}</button>
        </div>
      </div>
    );
  }

  return (
    <form className="form" ref={form} onSubmit={submit} noValidate>
      <div className="f">
        <label htmlFor="c-name">{t.name}</label>
        <input id="c-name" name="name" autoComplete="name" aria-invalid={!!errs.name} aria-describedby={errs.name ? "e-name" : undefined} onInput={() => clear("name")} />
        {errs.name && <p className="err" id="e-name">{errs.name}</p>}
      </div>
      <div className="f">
        <label htmlFor="c-phone">{t.phone}</label>
        <input id="c-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errs.phone} aria-describedby={errs.phone ? "e-phone" : undefined} onInput={() => clear("phone")} />
        {errs.phone && <p className="err" id="e-phone">{errs.phone}</p>}
      </div>
      <div className="f">
        <label htmlFor="c-biz">{t.business} <em>{t.optional}</em></label>
        <input id="c-biz" name="business" autoComplete="organization" />
      </div>
      <div className="f">
        <label htmlFor="c-city">{t.city} <em>{t.optional}</em></label>
        <input id="c-city" name="city" autoComplete="address-level2" placeholder={t.cityPh} />
      </div>
      <div className="f full">
        <label id="c-need-label" htmlFor="c-need">{t.need} <em>{t.optional}</em></label>
        <Select id="c-need" name="need" label={t.need} placeholder={t.needPick} options={t.needs} />
      </div>
      <fieldset className="f full">
        <legend>{t.covers} <em>{t.pickAny}</em></legend>
        <div className="picks">
          {t.policies.map((p) => (
            <label key={p}>
              <input type="checkbox" name="policy" value={p} />
              <span>{p}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="f full">
        <label htmlFor="c-msg">{t.more} <em>{t.optional}</em></label>
        <textarea id="c-msg" name="message" rows={3} placeholder={t.morePh} />
      </div>
      <div className="form-send">
        <BtnButton type="submit" label={t.send} hover={opensWa} />
        <p>{t.privacy}</p>
      </div>
    </form>
  );
}
