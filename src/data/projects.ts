import { IconType } from "react-icons";
import { IoBriefcaseSharp, IoDiceOutline } from "react-icons/io5";
import { CgBrowser } from "react-icons/cg";
import { FaFighterJet } from "react-icons/fa";

export enum ProjectCategory {
  GAMEDEV = 'GAME DEVELOPMENT',
  SOFTWARE = 'SOFTWARE',
  DESIGN = 'DESIGN'
}

export interface ProjectData {
    href: string;
    displayName: string;
    category: ProjectCategory;
    buttonIcon?: string;
    buttonIconComponent?: IconType;
}

export const projects: ProjectData[] = [
  {
    href: '/milk-man',
    displayName: 'Milk Man',
    category: ProjectCategory.GAMEDEV,
    buttonIcon: 'MilkBottle',
    // playbackhref: '/V76loa81SJWc5wZjnvbcHnJRXDioFPHQiiuWaf7GQeM',
  },
  {
    href: '/project-blackwall',
    displayName: 'Project Blackwall',
    category: ProjectCategory.GAMEDEV,
    buttonIcon: 'Circuit',
    // playbackhref: '/',
  },
  {
    href: '/manly-mines',
    displayName: 'Manly Mines',
    category: ProjectCategory.GAMEDEV,
    buttonIcon: 'Pickaxe',
    // playbackhref: '/',
  },
  {
    href: '/work-experience',
    displayName: 'Work experience',
    category: ProjectCategory.SOFTWARE,
    buttonIconComponent: IoBriefcaseSharp,
    // playbackhref: '/vvJAuF00KUUs7QgiXAyokhZHaPsX7Ml01qUl6ROVxaXB00',
  },
  {
    href: '/web-projects',
    displayName: 'Web projects, 2019-22',
    category: ProjectCategory.SOFTWARE,
    buttonIconComponent: CgBrowser,
  },
  {
    href: '/training-sim',
    displayName: 'Training simulator',
    category: ProjectCategory.DESIGN,
    buttonIconComponent: FaFighterJet,
  },
  {
    href: '/board-games',
    displayName: 'Board games',
    category: ProjectCategory.DESIGN,
    buttonIconComponent: IoDiceOutline,
  },
]
