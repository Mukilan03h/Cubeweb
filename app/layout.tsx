import "./css/style.css";

import { Inter, Noto_Sans_Tamil } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["500", "700"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata = {
  title: "CubeAI Solutions — AI Solutions That Transform Businesses",
  description:
    "CubeAI Solutions empowers organizations with intelligent AI, data-driven insights and scalable digital solutions. Home of ARIVU LLM, the Tamil-first foundation model.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${tamil.variable} bg-gray-50 font-inter tracking-tight text-gray-900 antialiased`}
      >
        <div className="flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
          {children}
        </div>
      </body>
    </html>
  );
}
