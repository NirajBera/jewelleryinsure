import { RootShell, rootMetadata, rootViewport } from "../root-shell";

export const metadata = rootMetadata;
export const viewport = rootViewport;

/* Root layout for the Hindi page, /hi/: same shell as English, with <html lang="hi-IN">. */
export default function HindiLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="hi">{children}</RootShell>;
}
