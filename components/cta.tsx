import Image from "next/image";
import Link from "next/link";
import Parallax from "@/components/parallax";
import Stripes from "@/public/images/stripes-dark.svg";

export default function Cta({
  title = "Let’s build what’s next with CubeAI",
  button = "Discuss your project",
}: {
  title?: string;
  button?: string;
}) {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="relative overflow-hidden rounded-2xl text-center shadow-xl before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-2xl before:bg-gray-900"
          data-aos="zoom-y-out"
        >
          {/* Glow */}
          <Parallax
            speed={-0.25}
            className="absolute bottom-0 left-1/2 -z-10 -translate-x-1/2 translate-y-1/2"
            aria-hidden="true"
          >
            <div className="h-56 w-[480px] rounded-full border-[20px] border-blue-500 blur-3xl" />
          </Parallax>
          {/* Stripes illustration */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 -z-10 -translate-x-1/2 transform"
            aria-hidden="true"
          >
            <Image
              className="max-w-none"
              src={Stripes}
              width={768}
              height={432}
              alt="Stripes"
            />
          </div>
          <div className="px-4 py-12 md:px-12 md:py-20">
            <h2 className="mb-6 border-y text-3xl font-bold text-gray-200 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-700/.7),transparent)1] md:mb-12 md:text-4xl">
              {title}
            </h2>
            <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
              <Link
                className="btn group mb-4 w-full bg-linear-to-t from-blue-600 to-blue-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-sm hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                href="/contact"
              >
                <span className="relative inline-flex items-center">
                  {button}{" "}
                  <span className="ml-1 tracking-normal text-blue-200 transition-transform group-hover:translate-x-0.5">
                    -&gt;
                  </span>
                </span>
              </Link>
            </div>
            <p className="mt-8 text-sm text-gray-400">
              <a className="text-gray-200 hover:text-white" href="mailto:contact@cubeaisolutions.com">contact@cubeaisolutions.com</a>
              <span className="mx-2 text-gray-600">·</span>
              <a className="text-gray-200 hover:text-white" href="tel:+919486938781">+91 94869 38781</a>
              <span className="mx-2 text-gray-600">·</span>
              Mon – Sat, 9 AM – 6 PM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
