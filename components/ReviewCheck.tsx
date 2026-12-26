"use client";
/* "Let's review your jewellery insurance" (client storybook, with chapter 6): the storybook's nine questions as
   tick boxes, and its button, which opens WhatsApp. Like the site's other WhatsApp buttons, the message comes
   ready to send: a greeting, then every question the visitor ticked. With nothing ticked it is the greeting alone.
   The boxes are plain checkboxes and the button reads them when it is pressed, so ticks made before the page has
   finished loading still go into the message. Without JavaScript the button opens WhatsApp with the greeting. */
import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/site";
import type { Content } from "@/lib/content/types";
import { Btn } from "./Btn";
import { WhatsApp } from "./Illus";

export function ReviewCheck({ text, opensWa }: { text: Content["review"]; opensWa: string }) {
  const list = useRef<HTMLUListElement>(null);
  const [picked, setPicked] = useState<number[]>([]);
  const read = () => [...(list.current?.querySelectorAll("input") ?? [])].flatMap((el, i) => (el.checked ? [i] : []));
  const message = (idx: number[]) => [text.msgIntro, ...(idx.length ? ["", ...idx.map((i) => `• ${text.items[i]}`)] : [])].join("\n");
  const sync = () => setPicked(read());
  useEffect(sync, []); // ticks made before the page finished loading

  return (
    <div className="rvw" data-rv>
      <div className="rvw-top">
        <h3 className="rvw-h" id="rvw-t">{text.title}</h3>
        <Btn
          className="rvw-btn"
          href={waLink(message(picked))}
          onClick={(e) => { e.currentTarget.href = waLink(message(read())); }}
          target="_blank"
          rel="noopener"
          icon={<WhatsApp className="ico" />}
          label={<>{text.button}{picked.length > 0 && <span className="rvw-count" aria-hidden="true">{picked.length}</span>}</>}
          hover={opensWa}
        />
      </div>
      <ul className="rvw-list" aria-labelledby="rvw-t" ref={list} onChange={sync}>
        {text.items.map((q, i) => (
          <li key={i}>
            <label className="rvw-item">
              <input type="checkbox" />
              <span>{q}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
