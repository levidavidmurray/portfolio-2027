import ProjectHeader from "@/components/ProjectHeader";
import WorkInfo from "./work-info";
import Link from "next/link";
import { IoArrowDownSharp, IoArrowUpSharp } from "react-icons/io5";

export interface WorkData {
    companyName: string;
    dateRange: string;
    positionName: string;
    descriptions: string[];
    takeawayDesc: string;
    timelineImage?: string;
}

const datas: WorkData[] = [
    {
        companyName: "Vention",
        dateRange: "Dec 2022 – Nov 2023",
        positionName: "Software Developer · Industrial automation",
        descriptions: [
            "Vention lets engineers design machines online and order the parts to build them. On the e-commerce team, I reworked regional pricing and order totals and integrated AvaTax to calculate and collect sales tax on US orders.",
            "I also build a system for running A/B tests and worked with designers to overhaul the homepage and product landing pages.",
        ],
        takeawayDesc: "I learned to trace a price all the way from the product page to checkout. A change to one calculation could affect what a customer saw several steps later.",
        timelineImage: "vention.png",
    },
    {
        companyName: "Epic!",
        dateRange: "Mar 2021 – Mar 2022",
        positionName: "Frontend Engineer · Children's digital library",
        descriptions: [
            "I built and A/B tested different versions of the subscription flow to see which helped more families upgrade from a free acount to a paid plan.",
            "I cut incremental Angular rebuild times by 60% and build a Chrome extension so developers and QA could skip repetitive steps when testing. I also helped teammates trace frontend bugs back to the API.",
        ],
        takeawayDesc: "I learned to look for the things we did dozens of times a day. Shaving a few seconds off a rebuild meant giving that time back to every developer on the team.",
        timelineImage: "epic.png",
    },
    {
        companyName: "Cloud Practice",
        dateRange: "Feb 2019 – Nov 2020",
        positionName: "Software Developer · Mobile & web applications",
        descriptions: [
            "When I returned to Cloud Practice, I **led the mobile rebuild of MyHealthAccess**, a patient booking site. We shipped iOS and Android apps that let patients book appointments and see their doctor over video.",
            "I turned the Rails app into an API, built a new frontend in Vue and TypeScript, and used WebRTC for video calls. I built a Spring service that shared the appointment queue with JunoEMR, the system clinics used to manage patient records.",
            "I also adapted the app for pharmacy kiosks, optimized database queries in JunoEMR and mentored new teammates through code reviews.",
        ],
        takeawayDesc: "I learned to think through both ends of an interaction. When a patient swiped their health card at a kiosk, what did the doctor need to see in their queue?",
        timelineImage: "cloud-practice-mobile.png",
    },
    {
        companyName: "Cloud Practice",
        dateRange: "Mar 2017 – Oct 2017",
        positionName: "Junior Software Developer · Electronic medical records",
        descriptions: [
            "In my first software job, I added features and unit tests to JunoEMR, fixed bugs and refactored legacy Java code in its Spring backend. On a small team, I also took **week-long on-call shifts** for application and server issues.",
        ],
        takeawayDesc: "During onboarding, I ran the commands in our Ansible playbooks by hand, line by line. That’s where I picked up the habit of looking underneath the tools I use.",
        timelineImage: "cloud-practice-junior.png",
    },
];

export default function ProfessionalExperiencePage() {
    return (
        <article className="pb-16">
            <ProjectHeader
              title="Work Experience"
              sepPos="after"
            >
            </ProjectHeader>

            <p className="mb-4">
                {/* This project started from me looking for an excuse to implement diegetic interactions.
                I then started wondering how immersive I could make something as simple as milking a cow. */}
            </p>

            <section className="pt-4">
                <div className="flex flex-col pl-56">
                    {datas.map((data, i) => (
                        <WorkInfo
                            key={`${data.companyName}-${data.dateRange}`}
                            workData={data}
                        />
                    ))}
                </div>
            </section>

            <div className="separator mt-12"></div>

            <div className="flex justify-between mt-4">
                <Link href="#" className="flex items-center gap-x-1">
                    <IoArrowDownSharp />
                    Download resume
                </Link>
                <a href="#top" className="flex items-center gap-x-1 cursor-pointer">
                    <IoArrowUpSharp />
                    Back to top
                </a>
            </div>
        </article>
    )
}