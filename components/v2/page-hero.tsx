import Image from "next/image";
import { Stage, Eyebrow, Title } from "./ui";

/**
 * Inner-page hero: text on the left, a painting on the right with the page's own
 * photo (or any card) floating on it.
 */
export default function PageHero({
  eyebrow,
  lead,
  muted,
  text,
  actions,
  image,
  imageAlt = "",
  card,
}: {
  eyebrow: string;
  lead: React.ReactNode;
  muted?: React.ReactNode;
  text?: React.ReactNode;
  actions?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  card?: React.ReactNode;
}) {
  return (
    <section className="pt-28 md:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6" data-reveal>
          <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          <Title as="h1" lead={lead} muted={muted} className="md:text-[4rem]" />
          {text && <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">{text}</p>}
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </div>
        <div className="lg:col-span-6" data-reveal style={{ ["--d" as string]: "150ms" }}>
          <Stage className="aspect-[5/4]">
            <div className="absolute inset-0 flex items-center justify-center p-8 md:p-12">
              {card ??
                (image && (
                  <div className="float-slow relative aspect-[4/3] w-full max-w-md overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_30px_60px_-25px_rgba(28,26,21,0.5)]">
                    <div className="relative h-full w-full overflow-hidden rounded-xl">
                      <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover" />
                    </div>
                  </div>
                ))}
            </div>
          </Stage>
        </div>
      </div>
    </section>
  );
}
