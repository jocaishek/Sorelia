import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Archivo } from "next/font/google";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

// Geist for everything you read, page titles and every number included.
// Geist Mono for dates, rates and card digits. Archivo Expanded for the
// wordmark alone.
const sans = Geist({ variable: "--font-geist", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500"] });
const brand = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  title: "Sorelia",
  description: "Know which card to use, every time you pay.",
  applicationName: "Sorelia",
};

export const viewport: Viewport = {
  themeColor: "#e5e5e1",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const THEME_SCRIPT = `try{var s=JSON.parse(localStorage.getItem("sorelia:v1")||"{}");if(location.pathname==="/"&&!s.onboarded){location.replace("/welcome")}var t=s.theme||"light";if(t==="dark"||(t==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${brand.variable}`} data-theme="light" suppressHydrationWarning>
      <head>
        {/* Before the first paint: send first visits to the welcome flow, and
            set the saved theme so a dark page never flashes light. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
