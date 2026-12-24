import { HiMiniArrowTurnDownRight } from "react-icons/hi2";
import { WorkData } from "./page";
import Image from "next/image";

type Props = {
    workData: WorkData;
};

export default function WorkInfo({ workData }: Props) {
    return (
        <div className="timeline-item w-full flex flex-col">
            <div className="timeline-header flex justify-between items-end relative">
                <div className="timeline-node"></div>

                <Image
                  className="absolute top-12 -left-56 pointer-events-none"
                  src={`/images/work-experience-assets/${workData.timelineImage}`}
                  width={172}
                  height={172}
                  alt=""
                />

                <h3 className="font-departure text-3xl">
                    {workData.companyName}
                </h3>

                <h3 className="font-mono text-slate-600">
                    {workData.dateRange}
                </h3>
            </div>

            <div className="timeline-body relative flex flex-col">
                <span className="tracking-wide text-sm text-slate-700 mt-1">
                    {workData.positionName}
                </span>

                <div className="flex flex-col gap-y-4 mt-4">
                    {workData.descriptions.map((desc, i) => (
                        <span key={i} className="font-sans">
                            {desc}
                        </span>
                    ))}
                </div>

                <div className="flex mt-4 text-slate-600">
                    <HiMiniArrowTurnDownRight
                        size={40}
                        className="relative bottom-[9px]"
                    />
                    <span className="font-sans pl-2">
                        {workData.takeawayDesc}
                    </span>
                </div>

                <hr className="border border-slate-400 border-dashed mt-6" />
            </div>
        </div>
    );
}