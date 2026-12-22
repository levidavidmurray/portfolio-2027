type Props = {
    title?: string;
    className?: string;
    children?: React.ReactNode;
    sepPos?: "before" | "after";
}

export default function ProjectHeader({
    title,
    className,
    children,
    sepPos = "before",
}: Props) {
    var isSepBefore = sepPos === "before";
    return (
        <div className={`${className}`}>
            {isSepBefore && <div className="separator my-4"></div>}
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-departure text-4xl font-semibold">{title}</h2>
                {children}
                {/* {project?.tag && <span className="">{project?.tag}</span>} */}
            </div>
            {!isSepBefore && <div className="separator my-4"></div>}
        </div>
    )
}