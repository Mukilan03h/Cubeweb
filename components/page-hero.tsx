import Image from "next/image";
import Parallax from "@/components/parallax";

export default function PageHero({
  eyebrow,
  title,
  accent,
  text,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text: string;
  image: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gray-900 pb-20 pt-36 md:pb-28 md:pt-44">
      {/* Background photo drifts slowly behind the content */}
      <Parallax speed={0.35} className="absolute -inset-y-[25%] inset-x-0 -z-30" aria-hidden="true">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
      </Parallax>
      <div
        className="absolute inset-0 -z-20 bg-linear-to-b from-gray-900/60 via-gray-900/80 to-gray-900"
        aria-hidden="true"
      />
      {/* Glow layers move at different rates for depth */}
      <Parallax speed={-0.15} className="pointer-events-none absolute -top-24 left-1/2 -z-10 -ml-[420px]" aria-hidden="true">
        <div className="h-96 w-96 rounded-full bg-blue-500 opacity-40 blur-[140px]" />
      </Parallax>
      <Parallax speed={0.1} className="pointer-events-none absolute bottom-0 left-1/2 -z-10 ml-[160px]" aria-hidden="true">
        <div className="h-80 w-80 rounded-full bg-sky-400 opacity-25 blur-[140px]" />
      </Parallax>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-linear-to-r from-transparent via-blue-400/60 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p
            className="mb-4 inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-blue-300"
            data-aos="zoom-y-out"
          >
            <span className="h-px w-6 bg-blue-400/70" aria-hidden="true" />
            {eyebrow}
            <span className="h-px w-6 bg-blue-400/70" aria-hidden="true" />
          </p>
          <h1
            className="mb-5 text-4xl font-bold text-white md:text-6xl"
            data-aos="zoom-y-out"
            data-aos-delay={100}
          >
            {title}{" "}
            {accent && (
              <span className="bg-linear-to-r from-blue-400 via-sky-300 to-blue-200 bg-clip-text text-transparent">
                {accent}
              </span>
            )}
          </h1>
          <p className="text-lg text-gray-300" data-aos="zoom-y-out" data-aos-delay={200}>
            {text}
          </p>
          {children && (
            <div className="mt-8" data-aos="zoom-y-out" data-aos-delay={300}>
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
