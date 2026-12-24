import type { Metadata, Viewport } from "next";
import "@fontsource-variable/gabarito";
import "@fontsource-variable/instrument-sans";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://jewelleryinsure.com"),
  title: "Jewellery Insure | Jewellers Block Policy, Rajkot",
  description:
    "Jewellers Block insurance for showroom stock, courier, travelling stock, fidelity, artisan stock and cash in transit. 17 years, 5,700 jewellers, 578+ claims settled. Talk to Harsh Vora.",
  openGraph: {
    title: "Jewellery Insure: Ab har jewellery hogi insured",
    description: "Jewellers Block Policy for showroom stock, courier, travelling stock, fidelity, artisan stock and cash in transit.",
    url: "https://jewelleryinsure.com",
    siteName: "Jewellery Insure",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Ab har jewellery hogi insured. Harsh Vora, Jewellery Insure" }],
  },
  twitter: { card: "summary_large_image", images: ["/images/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#f0ece0", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: browser extensions (Grammarly, LanguageTool, etc.)
    // inject attributes into <html>/<body> before React hydrates. This only
    // silences attribute mismatches on these two elements, not their children.
    <html lang="en-IN" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
