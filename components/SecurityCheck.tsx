"use client";
/* The client's Jewellery Security Checklist (from harsh-shield-insure.base44.app), after chapter 6: eight questions,
   a live score and the visitor's details. Only "Yes" counts towards the score, as on the client's own form. Reaching
   100% opens a popup. The site has no server, so sending works like the contact form: it opens WhatsApp with
   everything filled in, and nothing is stored here. */
import { useEffect, useRef, useState } from "react";
import { fill } from "@/lib/lang";
import { motion } from "@/lib/motion";
import { checklistPdf, waLink } from "@/lib/site";
import type { Content } from "@/lib/content/types";
import { Btn, BtnButton } from "./Btn";
import { Cross, Diamond, Download, WhatsApp } from "./Illus";

const CHOICES = ["yes", "no", "planned"] as const;
type Choice = (typeof CHOICES)[number];
/* What a chosen button's circle shows: a tick, a cross, a clock's hands. */
const MARK: Record<Choice, string> = { yes: "M6 12.5l4 4 8-9", no: "M7 7l10 10M17 7L7 17", planned: "M12 5.5V12l4.5 3" };
type Errs = Partial<Record<"business" | "owner" | "phone", string>>;

export function SecurityCheck({ text: t, form: f, opensWa }: { text: Content["security"]; form: Content["form"]; opensWa: string }) {
  const el = useRef<HTMLFormElement>(null);
  const win = useRef<HTMLDialogElement>(null);
  const [answers, setAnswers] = useState<(Choice | null)[]>(() => t.items.map(() => null));
  const [errs, setErrs] = useState<Errs>({});
  const [sent, setSent] = useState("");

  const total = t.items.length;
  const done = answers.filter((a) => a === "yes").length;
  const score = Math.round((done / total) * 100);

  const read = () => { const d = new FormData(el.current!); return t.items.map((_, i) => (d.get(`q${i}`) as Choice) ?? null); };
  useEffect(() => { setAnswers(read()); }, []); // eslint-disable-line react-hooks/exhaustive-deps -- answers given before the page finished loading

  const answer = () => {
    const now = read();
    setAnswers(now);
    if (done < total && now.every((a) => a === "yes")) { win.current?.showModal(); motion.lenis?.stop(); }
  };
  /* The WhatsApp message: the details given so far, the score and every answer. */
  const message = () => {
    const d = new FormData(el.current!);
    const now = read();
    const yes = now.filter((a) => a === "yes").length;
    const row = (label: string, k: string) => { const s = String(d.get(k) || "").trim(); return s ? `${label}: ${s}` : ""; };
    const details = [row(t.business, "business"), row(t.owner, "owner"), row(t.city, "city"), row(t.phone, "phone"), row(t.whatsapp, "whatsapp"), row(t.email, "email")].filter(Boolean);
    return [
      t.msgIntro, "", ...details, ...(details.length ? [""] : []),
      `${t.score}: ${Math.round((yes / total) * 100)}% (${fill(t.count, { n: yes, total })})`,
      ...t.items.map((q, i) => { const a = now[i]; return `${i + 1}. ${q.name}: ${a ? t[a] : t.none}`; }),
      ...(row(t.notes, "notes") ? ["", row(t.notes, "notes")] : []),
    ].join("\n");
  };

  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const d = new FormData(ev.currentTarget);
    const v = (k: string) => String(d.get(k) || "").trim();
    const digits = v("phone").replace(/\D/g, "");
    const e: Errs = {};
    if (v("business").length < 2) e.business = t.errBusiness;
    if (v("owner").length < 2) e.owner = t.errOwner;
    if (digits.length < 10 || digits.length > 13) e.phone = digits ? f.errPhoneShort : f.errPhone;
    setErrs(e);
    const first = Object.keys(e)[0];
    if (first) { ev.currentTarget.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus(); return; }
    const wa = waLink(message());
    window.open(wa, "_blank", "noopener");
    setSent(wa);
  };

  const field = (name: string, label: string, type = "text", auto = "off", err?: string) => (
    <div className="f">
      <label htmlFor={`s-${name}`}>{label}{["business", "owner", "phone"].includes(name) ? " *" : ""}</label>
      <input id={`s-${name}`} name={name} type={type} autoComplete={auto} aria-invalid={!!err} aria-describedby={err ? `s-${name}-e` : undefined} onInput={() => err && setErrs({ ...errs, [name]: undefined })} />
      {err && <p className="err" id={`s-${name}-e`}>{err}</p>}
    </div>
  );

  return (
    <form className="sc" ref={el} onSubmit={submit} noValidate>
      <div className="sc-score">
        <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <circle cx="50" cy="50" r="43" />
          <circle cx="50" cy="50" r="43" pathLength={100} style={{ strokeDashoffset: 100 - score }} data-zero={score === 0 || undefined} />
          <text x="50" y="51">{score}%</text>
        </svg>
        <div>
          <p className="sc-h">{t.score}</p>
          <p className="sc-n" role="status">{fill(t.count, { n: done, total })}</p>
        </div>
      </div>

      <div className="sc-qs" onChange={answer}>
        {t.items.map((q, i) => (
          <fieldset className="sc-q" key={i} data-a={answers[i] ?? undefined}>
            <legend className="sc-sr">{q.name}</legend>
            <span className="sc-i" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div className="sc-t" id={`sq-${i}`}><p className="sc-name">{q.name}</p><p className="sc-sub">{q.sub}</p></div>
            <div className="sc-pick">
              {CHOICES.map((c) => <label key={c}><input type="radio" name={`q${i}`} value={c} aria-describedby={`sq-${i}`} /><span><i aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d={MARK[c]} /></svg></i>{t[c]}</span></label>)}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="sc-form">
        {sent ? (
          <div className="sc-sent" tabIndex={-1} ref={(n) => n?.focus()}>
            <p className="sc-h">{t.sentTitle}</p>
            <p>{f.doneText}</p>
            <Btn href={sent} target="_blank" rel="noopener" icon={<WhatsApp className="ico" />} label={f.openWa} hover={f.sendIt} />
            <button type="button" className="txt" onClick={() => setSent("")}>{t.back}</button>
          </div>
        ) : null}
        {/* Kept in the page after sending, so "back" still has everything the visitor typed. */}
        <div className="sc-fields" hidden={!!sent}>
          <p className="sc-h">{t.details}</p>
          <div className="sc-grid">
            {field("business", t.business, "text", "organization", errs.business)}
            {field("owner", t.owner, "text", "name", errs.owner)}
            {field("city", t.city, "text", "address-level2")}
            {field("phone", t.phone, "tel", "tel", errs.phone)}
            {field("whatsapp", t.whatsapp, "tel", "tel")}
            {field("email", t.email, "email", "email")}
            <div className="f full">
              <label htmlFor="s-notes">{t.notes}</label>
              <textarea id="s-notes" name="notes" rows={2} placeholder={t.notesPh} />
            </div>
          </div>
          <BtnButton type="submit" label={t.submit} hover={opensWa} />
          <Btn className="sc-dl" variant="outline-accent" href={checklistPdf} download icon={<Download className="ico" />} label={t.download} hover={t.pdf} />
        </div>
      </div>

      <dialog className="pd sc-win" ref={win} aria-labelledby="sc-win-t" data-lenis-prevent="" onClose={() => motion.lenis?.start()} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="sc-win-in">
          <button type="button" className="pd-x" onClick={() => win.current?.close()} aria-label={t.close}><Cross /></button>
          <div className="sc-burst" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => <i key={i} style={{ "--a": `${i * 36}deg` } as React.CSSProperties}><Diamond /></i>)}
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" pathLength={100} /></svg>
            <p><b>100</b>/100</p>
          </div>
          <p className="sc-win-t" id="sc-win-t">{t.winTitle}</p>
          <p className="sc-win-lead">{t.winLead}</p>
          <p>{t.winText}</p>
          <p className="sc-note"><b>{t.noteLabel}</b> {t.note}</p>
          <div className="sc-win-acts">
            <Btn href={waLink(t.msgIntro)} onClick={(e) => { e.currentTarget.href = waLink(message()); }} target="_blank" rel="noopener" icon={<WhatsApp className="ico" />} label={t.winWa} hover={opensWa} />
            <Btn variant="outline-accent" href={checklistPdf} download icon={<Download className="ico" />} label={t.download} hover={t.pdf} />
            <button type="button" className="txt" onClick={() => win.current?.close()}>{t.close}</button>
          </div>
        </div>
      </dialog>
    </form>
  );
}
