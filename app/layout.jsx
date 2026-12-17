import localFont from "next/font/local";
import "./globals.css";
import AppProvider from "@/components/AppProvider";
import ContactDialog from "@/components/ContactDialog";
import { SvgDefs } from "@/components/Icons";
import { siteUrl } from "@/lib/data";

// next/font preloads the main font and gives its fallback the same size, so text appears at once and doesn't jump.
// The Japanese font is heavy and decorative: AppProvider loads it after the page.
const sans = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-sans",
});

// Defaults. Title, description, canonical and share preview are set by each page with pageMeta (lib/seo.js).
export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "VANTRE® — Studio di design a Milano", template: "%s — VANTRE®" },
  applicationName: "Vantre",
  formatDetection: { telephone: false },
  appleWebApp: { capable: true, title: "Vantre", statusBarStyle: "black-translucent" },
  icons: {
    icon: { url: "/icone/icon.svg", type: "image/svg+xml", sizes: "any" },
    apple: { url: "/icone/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0b0c",
  colorScheme: "light",
};

// Runs before paint: enables JS-only styles and honours reduced motion without a flash.
// "boot" (globals.css) leaves what is below the first screen out of the very first paint, so the page shows sooner.
// It goes away right after that paint, and is not used when the page opens further down (link to a section, reload, back).
const boot = `(function(d){var c=d.documentElement.classList;c.remove('no-js');c.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)c.add('reduce');var n=performance.getEntriesByType('navigation')[0];if(!location.hash&&n&&n.type==='navigate'){c.add('boot');var off=function(){c.remove('boot')};requestAnimationFrame(function(){setTimeout(off)});addEventListener('load',off)}})(document)`;

export default function RootLayout({ children }) {
  return (
    <html lang="it" className={`no-js ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Vai al contenuto
        </a>
        <SvgDefs />
        <AppProvider>
          {children}
          <ContactDialog />
        </AppProvider>
      </body>
    </html>
  );
}
