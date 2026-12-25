import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import { Providers } from "@/components/providers";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import "./globals.css";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const title = `${site.name} · ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: `${site.name} portfolio`,
  authors: [{ name: site.name }],
  keywords: ["Sarvesswaran S", "Cloud engineer", "DevOps engineer", "AI engineer", "YOLOv4", "Golang", "AWS", "Chennai", "portfolio"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title,
    description: site.description,
    url: "/",
    siteName: site.name,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Real output from the YOLOv4 animal intrusion detector" }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
  other: {
    "claude:search":
      "Personal portfolio of a cloud, DevOps and AI engineer: a warm, editorial one-page site with large serif type, a portrait, an interactive timeline, two project case studies with real detector screenshots and code, a skills grid, certifications and contact links. Light and dark themes.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ebe7e0" },
    { media: "(prefers-color-scheme: dark)", color: "#12110f" },
  ],
};

/** Sets the theme before first paint so there is no flash. */
const themeScript = `(function(){try{var d=document.documentElement,s=localStorage.getItem('theme'),c=d.getAttribute('data-theme');d.setAttribute('data-theme',s||c||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'))}catch(e){}})()`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "SRM Institute of Science and Technology" },
    { "@type": "CollegeOrUniversity", name: "Sri Krishna Adithya College of Arts and Science" },
  ],
  knowsAbout: ["Cloud computing", "DevOps", "Computer vision", "YOLOv4", "Golang", "AWS", "Generative AI"],
  email: `mailto:${site.contact.email}`,
  sameAs: [site.contact.links.find((l) => l.label === "LinkedIn")?.href, site.contact.github].filter(Boolean),
  image: site.portrait ? asset(site.portrait.src) : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      {/*
        No hand-written <head>: hosts such as Netlify inject a comment into <head>,
        and React then fails to hydrate it. Next adds the metadata tags itself, and
        these two scripts work the same at the start of <body>.
      */}
      <body className="grain">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
