import Image from "next/image";
import Link from "next/link";
import CubeMark from "@/public/brand/cube-mark.png";
import PlanetOverlayImg from "@/public/images/planet-overlay.svg";
import Parallax from "@/components/parallax";
import { products } from "@/lib/site";

const icons = [
  "M10.284.33a1 1 0 1 0-.574 1.917 6.049 6.049 0 0 1 2.417 1.395A1 1 0 0 0 13.5 2.188 8.034 8.034 0 0 0 10.284.33ZM6.288 2.248A1 1 0 0 0 5.718.33 8.036 8.036 0 0 0 2.5 2.187a1 1 0 0 0 1.372 1.455 6.036 6.036 0 0 1 2.415-1.395ZM1.42 5.401a1 1 0 0 1 .742 1.204 6.025 6.025 0 0 0 0 2.79 1 1 0 0 1-1.946.462 8.026 8.026 0 0 1 0-3.714A1 1 0 0 1 1.421 5.4Zm2.452 6.957A1 1 0 0 0 2.5 13.812a8.036 8.036 0 0 0 3.216 1.857 1 1 0 0 0 .574-1.916 6.044 6.044 0 0 1-2.417-1.395Zm9.668.04a1 1 0 0 1-.041 1.414 8.033 8.033 0 0 1-3.217 1.857 1 1 0 1 1-.571-1.917 6.035 6.035 0 0 0 2.415-1.395 1 1 0 0 1 1.414.042Zm2.242-6.255a1 1 0 1 0-1.946.462 6.03 6.03 0 0 1 0 2.79 1 1 0 1 0 1.946.462 8.022 8.022 0 0 0 0-3.714Z",
  "M14.29 2.614a1 1 0 0 0-1.58-1.228L6.407 9.492l-3.199-3.2a1 1 0 1 0-1.414 1.415l4 4a1 1 0 0 0 1.496-.093l7-9ZM1 14a1 1 0 1 0 0 2h14a1 1 0 1 0 0-2H1Z",
  "M2 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4Zm2-4a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V4a4 4 0 0 0-4-4H4Zm1 10a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2H5Z",
  "M8 0a1 1 0 0 1 1 1v14a1 1 0 1 1-2 0V1a1 1 0 0 1 1-1Zm6 3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h1a1 1 0 1 1 0 2h-1a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3h1a1 1 0 1 1 0 2h-1ZM1 1a1 1 0 0 0 0 2h1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H1a1 1 0 1 0 0 2h1a3 3 0 0 0 3-3V4a3 3 0 0 0-3-3H1Z",
  "M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm0-2a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm1.715-6.752a1 1 0 0 1 .57-1.916 8.014 8.014 0 0 1 5.383 5.383 1 1 0 1 1-1.916.57 6.014 6.014 0 0 0-4.037-4.037Zm4.037 7.467a1 1 0 1 1 1.916.57 8.014 8.014 0 0 1-5.383 5.383 1 1 0 1 1-.57-1.916 6.014 6.014 0 0 0 4.037-4.037Zm-7.467 4.037a1 1 0 1 1-.57 1.916 8.014 8.014 0 0 1-5.383-5.383 1 1 0 1 1 1.916-.57 6.014 6.014 0 0 0 4.037 4.037Z",
  "M9 1a1 1 0 1 0-2 0v6a1 1 0 0 0 2 0V1ZM4.572 3.08a1 1 0 0 0-1.144-1.64A7.987 7.987 0 0 0 0 8a8 8 0 0 0 16 0c0-2.72-1.36-5.117-3.428-6.56a1 1 0 1 0-1.144 1.64A5.987 5.987 0 0 1 14 8 6 6 0 1 1 2 8a5.987 5.987 0 0 1 2.572-4.92Z",
];

export default function FeaturesPlanet() {
  return (
    <section id="products" className="relative scroll-mt-24 before:absolute before:inset-0 before:-z-20 before:bg-gray-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-16 text-center md:pb-20">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-400">Our products</p>
            <h2 className="text-3xl font-bold text-gray-200 md:text-4xl">
              AI-powered enterprise products
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              A suite of AI-powered solutions designed to streamline operations, enhance customer
              relationships, and accelerate digital transformation.
            </p>
          </div>
          {/* Planet */}
          <div className="pb-16 md:pb-20" data-aos="zoom-y-out">
            <div className="text-center">
              <div className="relative inline-flex rounded-full before:absolute before:inset-0 before:-z-10 before:scale-[.85] before:animate-[pulse_4s_cubic-bezier(.4,0,.6,1)_infinite] before:bg-linear-to-b before:from-blue-900 before:to-sky-700/50 before:blur-3xl after:absolute after:inset-0 after:rounded-[inherit] after:[background:radial-gradient(closest-side,var(--color-blue-500),transparent)]">
                <div className="flex h-[300px] w-[300px] items-center justify-center rounded-full bg-gray-900 md:h-[400px] md:w-[400px]">
                  <Image
                    className="animate-[float_4s_ease-in-out_infinite_both]"
                    src={CubeMark}
                    width={200}
                    height={200}
                    alt="CubeAI Solutions"
                  />
                </div>
                <div className="pointer-events-none" aria-hidden="true">
                  <Image
                    className="absolute -right-64 -top-20 z-10 max-w-none"
                    src={PlanetOverlayImg}
                    width={789}
                    height={755}
                    alt="Planet decoration"
                  />
                  <Parallax speed={-0.12} className="absolute inset-0">
                    <span className="absolute -left-28 top-16 z-10 animate-[float_4s_ease-in-out_infinite_both] opacity-80 transition-opacity duration-500 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-700/60 bg-gray-800/80 px-4 py-2 text-sm font-medium text-gray-200 shadow-lg backdrop-blur-sm"><span className="h-2 w-2 rounded-full bg-blue-400" />iSpeak™ AI Voice Agent</span>
                    <span className="absolute left-56 top-7 z-10 animate-[float_4s_ease-in-out_infinite_1s_both] opacity-30 transition-opacity duration-500 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-700/60 bg-gray-800/80 px-4 py-2 text-sm font-medium text-gray-200 shadow-lg backdrop-blur-sm"><span className="h-2 w-2 rounded-full bg-blue-400" />Andromeda CRM</span>
                    <span className="absolute -left-20 bottom-24 z-10 animate-[float_4s_ease-in-out_infinite_2s_both] opacity-25 transition-opacity duration-500 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-700/60 bg-gray-800/80 px-4 py-2 text-sm font-medium text-gray-200 shadow-lg backdrop-blur-sm"><span className="h-2 w-2 rounded-full bg-blue-400" />Orion ERP</span>
                    <span className="absolute bottom-32 left-64 z-10 animate-[float_4s_ease-in-out_infinite_3s_both] opacity-80 transition-opacity duration-500 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-gray-700/60 bg-gray-800/80 px-4 py-2 text-sm font-medium text-gray-200 shadow-lg backdrop-blur-sm"><span className="h-2 w-2 rounded-full bg-blue-400" />Nebula CDM</span>
                  </Parallax>
                </div>
              </div>
            </div>
          </div>
          {/* Grid */}
          <div className="grid overflow-hidden sm:grid-cols-2 lg:grid-cols-3 *:relative *:p-6 *:before:absolute *:before:bg-gray-800 *:before:[block-size:100vh] *:before:[inline-size:1px] *:before:[inset-block-start:0] *:before:[inset-inline-start:-1px] *:after:absolute *:after:bg-gray-800 *:after:[block-size:1px] *:after:[inline-size:100vw] *:after:[inset-block-start:-1px] *:after:[inset-inline-start:0] md:*:p-10">
            {products.map((p, i) => (
              <article key={p.name} className="group">
                <h3 className="mb-1 flex items-center space-x-2 font-medium text-gray-200">
                  <svg className="shrink-0 fill-blue-500" xmlns="http://www.w3.org/2000/svg" width={16} height={16} aria-hidden="true">
                    <path d={icons[i % icons.length]} />
                  </svg>
                  <Link href={p.href} className="after:absolute after:inset-0 hover:text-white">
                    {p.name}
                  </Link>
                </h3>
                <p className="mb-2 text-sm font-medium text-blue-300/90">{p.tagline}</p>
                <p className="text-[15px] text-gray-400">{p.description}</p>
                <span className="mt-3 inline-block text-sm font-medium text-blue-400 opacity-0 transition group-hover:opacity-100">
                  Learn more -&gt;
                </span>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/products" className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15">
              Explore all products <span className="ml-1 text-blue-300">-&gt;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
