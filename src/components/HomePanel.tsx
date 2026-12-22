"use client";

import { projects } from "@/data/projects";
import HomePanelButton from "./HomePanelButton"
import { usePathname } from "next/navigation";
import Link from "next/link";
import { FaPlay } from "react-icons/fa";

type Props = {
    className?: String;
}

export default function HomePanel({ className }: Props) {
    const pathname = usePathname();
    const categoryMap = Object.groupBy(projects, p => p.category);

    return (
        <div className={`flex flex-col ${className}`}>
            <p className="font-sans">
                I'm Levi, a software developer from Powell River, BC.
                I've been building software since 2017 and making games full-time since 2023.
            </p>
            <Link
              href="/?watch=1"
              className="bg-(--foreground2) text-white px-4 py-2 w-fit flex items-center gap-5 my-4"
            >
                <FaPlay />
                <span>Watch demo reel</span>
            </Link>
            <div className="flex flex-col gap-y-2">
                {Object.entries(categoryMap).map(([category, items]) => (
                    <div key={category}>
                        <h2 className="mb-2 text-neutral-600 tracking-wider">{category}</h2>
                        <div className="flex flex-col">
                        {items.map(p => (
                            <HomePanelButton
                                key={p.href}
                                href={p.href}
                                icon={p.buttonIcon}
                                iconComponent={p.buttonIconComponent}
                                selected={pathname == p.href}
                            >
                                {p.displayName}
                            </HomePanelButton>
                        ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}