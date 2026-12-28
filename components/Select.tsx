"use client";
/* A dropdown in the site's own look (the browser's list cannot be styled). It behaves like the real thing: arrow keys,
   Home, End, typing a first letter, Enter, Esc, and a click anywhere else closes it. A hidden field carries the
   choice, so the form reads it like any other input. */
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Check, Chevron } from "./Illus";

export function Select({ id, name, label, placeholder, options }: { id: string; name: string; label: string; placeholder: string; options: string[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(-1);
  const [at, setAt] = useState(0); // the option the keyboard is on

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    addEventListener("pointerdown", away);
    return () => removeEventListener("pointerdown", away);
  }, [open]);

  const show = () => { setAt(Math.max(0, value)); setOpen(true); };
  const pick = (i: number) => { setValue(i); setOpen(false); };
  const onKey = (e: KeyboardEvent) => {
    const last = options.length - 1;
    const move: Record<string, number> = { ArrowDown: Math.min(last, at + 1), ArrowUp: Math.max(0, at - 1), Home: 0, End: last };
    if (e.key === "Escape") { if (open) { e.preventDefault(); setOpen(false); } return; }
    if (e.key === "Tab") { setOpen(false); return; }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (open) pick(at); else show(); return; }
    if (e.key in move) { e.preventDefault(); if (open) setAt(move[e.key]); else show(); return; }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
      const from = options.map((_, i) => (at + 1 + i) % options.length);
      const hit = from.find((i) => options[i].toLowerCase().startsWith(e.key.toLowerCase()));
      if (hit !== undefined) { setAt(hit); setOpen(true); }
    }
  };

  return (
    <div className="sel" ref={box}>
      <input type="hidden" name={name} value={value < 0 ? "" : options[value]} />
      <button type="button" id={id} className="sel-btn" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`} aria-labelledby={`${id}-label ${id}`} aria-activedescendant={open ? `${id}-${at}` : undefined} data-empty={value < 0 || undefined} onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKey}>
        <span>{value < 0 ? placeholder : options[value]}</span><Chevron />
      </button>
      <ul className="sel-list" id={`${id}-list`} role="listbox" aria-label={label} hidden={!open}>
        {options.map((o, i) => (
          <li key={o} id={`${id}-${i}`} role="option" aria-selected={i === value} data-at={i === at || undefined} onPointerMove={() => setAt(i)} onClick={() => pick(i)}>
            {o}{i === value && <Check />}
          </li>
        ))}
      </ul>
    </div>
  );
}
