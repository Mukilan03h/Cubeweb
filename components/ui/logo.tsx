import Link from "next/link";
import Image from "next/image";
import LogoImg from "@/public/brand/cubeai-logo.png";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex" aria-label="CubeAI Solutions">
      <Image src={LogoImg} alt="CubeAI Solutions" height={36} priority />
    </Link>
  );
}
