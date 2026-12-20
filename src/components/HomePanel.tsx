import Image from "next/image"

export default function HomePanel({ className }: {className?: String}) {
    return (
        <div className={`flex flex-col ${className}`}>
            <p className="font-sans">I'm Levi, a software developer from Powell River, BC. I've been building software since 2017 and making games full-time since 2023.</p>
        </div>
    )
}