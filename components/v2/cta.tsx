import Image from "next/image";
import { contact } from "@/lib/site";
import { Stage, Arrow, Button, Glass } from "./ui";
import Mark from "@/public/brand/cube-mark.png";

export default function Cta({
  lead = "Let’s build what’s next,",
  muted = "together.",
  text = "Tell us about your goals and we’ll show you where AI, automation and enterprise software can help first.",
  button = "Discuss your project",
  href = "/contact",
}: {
  lead?: string;
  muted?: string;
  text?: string;
  button?: string;
  href?: string;
}) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-[32px] bg-gray-100 lg:grid-cols-2" data-reveal>
          <div className="flex flex-col justify-center p-8 md:p-14">
            <h2 className="text-[2.5rem] leading-[1.05] md:text-[3.25rem]">
              {lead}
              <span className="block text-gray-500">{muted}</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-gray-600">{text}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={href} className="group">
                {button} <Arrow />
              </Button>
              <Button href={`mailto:${contact.email}`} variant="ghost">
                {contact.email}
              </Button>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              {contact.phone} · {contact.hours[0]}
            </p>
          </div>
          <Stage className="m-2 min-h-[320px] rounded-[26px] lg:m-2.5">
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <Glass className="float-slow w-full max-w-sm">
                <div className="flex items-center gap-3">
                  <Image src={Mark} alt="" width={36} height={36} className="rounded-full bg-gray-100 p-1.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">CubeAI team</p>
                    <p className="text-xs text-gray-500">Mon – Sat, 9 AM – 6 PM</p>
                  </div>
                  <span className="ml-auto h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                </div>
                <p className="mt-4 rounded-xl bg-gray-100 p-3 text-sm text-gray-700">
                  Hi! Share what you’d like to automate or build — we’ll suggest where AI can help first.
                </p>
              </Glass>
            </div>
          </Stage>
        </div>
      </div>
    </section>
  );
}
