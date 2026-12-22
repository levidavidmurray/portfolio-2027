import Image from "next/image";
import ExtLink from "@/components/ExtLink";
import Link from "next/link";

export default function Header() {
  return (
      <header className="w-full flex max-md:justify-between">
        <Link href="/" className="flex flex-col w-fit md:shrink-0">
          <div className="flex">
            <div className="text-3xl md:text-5xl font-departure font-semibold">LEVI MURRAY</div>
            <div className="header-cursor"></div>
          </div>
          <div className="text-lg">Game programmer & 3D generalist</div>
        </Link>
        <div className="max-md:hidden w-full mx-6">
          <Image
            src="/images/boat.png"
            className="mx-auto"
            style={{width: '660px'}}
            width={2099}
            height={328}
            alt=""
          />
        </div>
        <div className="flex flex-col gap-y-1">
          <ExtLink href="#">Email</ExtLink>
          <ExtLink href="https://github.com/levidavidmurray" target="_blank">Github</ExtLink>
          <ExtLink href="#" iconStyle={{transform: 'rotate(135deg)'}}>Resume</ExtLink>
        </div>
      </header>
  );
}
