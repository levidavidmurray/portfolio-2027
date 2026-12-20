import Image from "next/image";
import ExtLink from "@/components/ExtLink";
import HomePanel from "@/components/HomePanel";
import HomeProjectDisplay from "@/components/HomeProjectDisplay";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full max-w-312 mx-auto pt-12">
      <header className="w-full flex">
        <div className="flex flex-col w-fit shrink-0">
          <div className="flex">
            <div className="text-5xl font-departure font-semibold">LEVI MURRAY</div>
            <div className="header-cursor"></div>
          </div>
          <div className="text-lg">Game programmer & 3D generalist</div>
        </div>
        <div className="w-full mx-6">
          <Image
            src="/images/boat.png"
            className="mx-auto"
            style={{width: '660px'}}
            width={2099}
            height={328}
            alt=""
          />
        </div>
        <div className="flex flex-col">
          <ExtLink>Email</ExtLink>
          <ExtLink>Github</ExtLink>
          <ExtLink icon="ArrowDown">Resume</ExtLink>
        </div>
      </header>

      <div className="separator my-6"></div>

      <main className="flex gap-x-8">
        <HomePanel className="max-w-90" />
        <HomeProjectDisplay className="w-full" />
      </main>
    </div>
  );
}
