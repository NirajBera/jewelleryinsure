"use client";
/* A script that runs while the page is being read, before the first paint. The browser runs it from the page's HTML
   only, never when React draws it, so in the browser its type says it is plain text. That is the pattern from Next's
   guide (preventing-flash-before-hydration), and it keeps React from warning about a script it will not run. */
export function InlineScript({ id, code }: { id: string; code: string }) {
  return (
    <script
      id={id}
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
