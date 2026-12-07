import Image from "next/image";
import CubeMark from "@/public/brand/cube-mark.png";

const stats = [
  ["70+", "Projects"],
  ["40+", "Happy clients"],
  ["50+", "Collaborations"],
  ["98%", "Client satisfaction"],
];

export default function LargeTestimonial() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="space-y-3 text-center">
            <div className="relative inline-flex">
              <svg
                className="absolute -left-6 -top-2 -z-10"
                width={40}
                height={49}
                viewBox="0 0 40 49"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22.7976 -0.000136375L39.9352 23.4746L33.4178 31.7234L13.7686 11.4275L22.7976 -0.000136375ZM9.34947 17.0206L26.4871 40.4953L19.9697 48.7441L0.320491 28.4482L9.34947 17.0206Z"
                  fill="#D1D5DB"
                />
              </svg>
              <Image src={CubeMark} width={48} height={48} alt="CubeAI Solutions" />
            </div>
            <p className="text-2xl font-bold text-gray-900">
              “We help businesses unlock the power of data through{" "}
              <em className="italic text-gray-500">
                intelligent automation, predictive analytics
              </em>{" "}
              and custom AI solutions tailored to real-world challenges.”
            </p>
            <div className="text-sm font-medium text-gray-500">
              <span className="text-gray-700">CubeAI Solutions</span>{" "}
              <span className="text-gray-400">/</span>{" "}
              <span className="text-blue-600">KSR Kalvi Nagar, Tiruchengode</span>
            </div>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-6 border-y py-8 text-center [border-image:linear-gradient(to_right,transparent,var(--color-slate-200),transparent)1] md:grid-cols-4">
            {stats.map(([n, l]) => (
              <div key={l}>
                <dt className="text-3xl font-bold text-blue-600">{n}</dt>
                <dd className="text-sm text-gray-600">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
