import { ProjectData } from "@/app/page";
import Image from "next/image"
import VideoPlayer from "./VideoPlayer";

type Props = {
    project?: ProjectData | null;
    className?: string;
}

export default function HomeProjectDisplay({ project, className }: Props) {
    return (
        <div className={`${className}`}>
            {/* <div className="w-full aspect-16/9 bg-(--accent)"></div> */}
            {project?.playbackId && <VideoPlayer playbackId={project.playbackId}></VideoPlayer>}
            <div className="separator my-6"></div>
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-departure text-5xl font-semibold">{project?.displayName}</h2>
                {project?.tag && <span className="">{project?.tag}</span>}
            </div>
            <p className="font-sans">I started with one question. How satisfying could I make milking a cow? Now it's a small-town delivery game set on a Pacific Northwest island.</p>
        </div>
    )
}