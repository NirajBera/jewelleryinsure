import { RootShell, rootMetadata, rootViewport } from "../root-shell";

export const metadata = rootMetadata;
export const viewport = rootViewport;

/* Root layout for the English pages: / and /design-system. The Hindi page has its own (app/hi/layout.tsx). */
export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
