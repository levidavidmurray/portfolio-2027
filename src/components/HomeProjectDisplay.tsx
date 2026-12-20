import Image from "next/image"

export default function HomeProjectDisplay({ className }: {className?: String}) {
    return (
        <div className={`${className}`}>
            <div className="w-full aspect-16/9 bg-(--accent)"></div>
            <div className="separator my-6"></div>
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-departure text-5xl font-semibold">Milk Man</h2>
                <span className="">Godot 4 / Solo project</span>
            </div>
            <p className="font-sans">I started with one question. How satisfying could I make milking a cow? Now it's a small-town delivery game set on a Pacific Northwest island.</p>
        </div>
    )
}