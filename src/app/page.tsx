'use client';

import Image from "next/image";
import ExtLink from "@/components/ExtLink";
import HomePanel from "@/components/HomePanel";
import HomeProjectDisplay from "@/components/HomeProjectDisplay";
import { useState } from "react";
import { IoBriefcaseSharp, IoDiceOutline } from "react-icons/io5";
import { IconType } from "react-icons";
import { CgBrowser } from "react-icons/cg";
import { FaFighterJet } from "react-icons/fa";

export enum ProjectCategory {
  GAMEDEV = 'GAME DEVELOPMENT',
  SOFTWARE = 'SOFTWARE',
  DESIGN = 'DESIGN'
}

export interface ProjectData {
  id: string;
  displayName: string;
  tag?: string;
  buttonIcon?: string;
  buttonIconComponent?: IconType;
  category: ProjectCategory;
  playbackId?: string;
}

const projects: ProjectData[] = [
  {
    id: 'milk-man',
    displayName: 'Milk Man',
    tag: 'Godot / Solo project',
    buttonIcon: 'MilkBottle',
    category: ProjectCategory.GAMEDEV,
    playbackId: 'V76loa81SJWc5wZjnvbcHnJRXDioFPHQiiuWaf7GQeM',
  },
  {
    id: 'project-blackwall',
    displayName: 'Project Blackwall',
    tag: 'Godot / Solo project',
    buttonIcon: 'Circuit',
    category: ProjectCategory.GAMEDEV,
    playbackId: 'a01umsA02As8NYW7RO00bJJkIkZhXIIEDrNLdUCjhyu8xE',
  },
  {
    id: 'manly-mines',
    displayName: 'Manly Mines',
    tag: 'Godot / Solo project',
    buttonIcon: 'Pickaxe',
    category: ProjectCategory.GAMEDEV,
    playbackId: 'PNbcymNUOknFFCQANxwehXOcILi01z5Tg8tOXYopOQFs',
  },
  {
    id: 'professional-experience',
    displayName: 'Professional experience',
    category: ProjectCategory.SOFTWARE,
    buttonIconComponent: IoBriefcaseSharp,
    playbackId: 'vvJAuF00KUUs7QgiXAyokhZHaPsX7Ml01qUl6ROVxaXB00',
  },
  {
    id: 'web-projects',
    displayName: 'Web projects, 2019-22',
    category: ProjectCategory.SOFTWARE,
    buttonIconComponent: CgBrowser,
  },
  {
    id: 'training-sim',
    displayName: 'Training simulator',
    category: ProjectCategory.DESIGN,
    buttonIconComponent: FaFighterJet,
  },
  {
    id: 'board-games',
    displayName: 'Board games',
    category: ProjectCategory.DESIGN,
    buttonIconComponent: IoDiceOutline,
  },
]

export default function Home() {
  const [currentProject, setCurrentProject] = useState<ProjectData | null>(null);

  const handleProjectChange = (project: ProjectData) => {
    setCurrentProject(project);
  };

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
          <ExtLink iconStyle={{transform: 'rotate(135deg)'}}>Resume</ExtLink>
        </div>
      </header>

      <div className="separator my-6"></div>

      <main className="flex gap-x-8">
        <HomePanel projects={projects} currentProject={currentProject} onProjectChange={handleProjectChange} className="max-w-90" />
        <HomeProjectDisplay project={currentProject} className="w-full" />
      </main>
    </div>
  );
}
