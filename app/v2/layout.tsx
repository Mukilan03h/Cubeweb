import { Newsreader, Onest } from "next/font/google";
import Header from "@/components/v2/header";
import Footer from "@/components/v2/footer";
import Splash from "@/components/v2/splash";
import RevealObserver from "@/components/v2/reveal";
import "./v2.css";

// The new UI lives under /v2 with its own fonts, header and footer.
// The original site under app/(default) is untouched.

const onest = Onest({ subsets: ["latin"], variable: "--font-onest", display: "swap" });
const serif = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

// Runs before first paint: skip the splash if it was already seen this session,
// if the visitor prefers reduced motion, or with ?nosplash.
// It adds a style rule instead of a class on <html>, so React hydration is not disturbed.
const splashGate = `try{if(sessionStorage.getItem("cubeai-splash-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches||/[?&]nosplash/.test(location.search)){window.__ui2NoSplash=1;var s=document.createElement("style");s.textContent=".ui2-splash{display:none!important}";document.head.appendChild(s)}}catch(e){}`;

export const metadata = {
  title: { default: "CubeAI Solutions — AI that transforms businesses", template: "%s — CubeAI Solutions" },
  description:
    "Enterprise AI agents, data analytics, vision AI, cybersecurity, IoT and cloud engineering — plus ARIVU LLM, our Tamil-first foundation model.",
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`ui2 ${onest.variable} ${serif.variable} flex min-h-screen flex-col antialiased`}>
      <script dangerouslySetInnerHTML={{ __html: splashGate }} />
      <link rel="preload" href="/spline/genkub.splinecode" as="fetch" crossOrigin="anonymous" />
      <Splash />
      <Header />
      <main className="grow">{children}</main>
      <Footer />
      <RevealObserver />
    </div>
  );
}
