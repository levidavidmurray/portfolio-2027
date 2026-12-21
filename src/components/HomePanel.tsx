'use client';

import HomePanelButton from "./HomePanelButton"
import { ProjectData } from "@/app/page";

type Props = {
    projects: ProjectData[];
    currentProject: ProjectData | null;
    onProjectChange: (project: ProjectData) => void;
    className?: String;
}

export default function HomePanel(props: Props) {
    const {
        projects,
        currentProject,
        onProjectChange,
        className,
    } = props;

    const categoryMap = Object.groupBy(projects, p => p.category);

    const handleClick = (project: ProjectData) => {
        onProjectChange(project);
    };

    return (
        <div className={`flex flex-col ${className}`}>
            <p className="font-sans">I'm Levi, a software developer from Powell River, BC. I've been building software since 2017 and making games full-time since 2023.</p>
            <div className="flex flex-col mt-4 gap-y-2">
                {Object.entries(categoryMap).map(([category, items]) => (
                    <div key={category}>
                        <h2 className="mb-2 text-neutral-600 tracking-wider">{category}</h2>
                        <div className="flex flex-col">
                        {items.map(p => (
                            <HomePanelButton
                                className={p == currentProject ? 'selected' : '' }
                                selected={p == currentProject}
                                key={p.id}
                                icon={p.buttonIcon}
                                iconComponent={p.buttonIconComponent}
                                onPress={() => handleClick(p)}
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