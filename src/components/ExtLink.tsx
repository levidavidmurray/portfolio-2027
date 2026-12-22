import Image from "next/image"
import { CSSProperties, HTMLAttributeAnchorTarget } from "react"

type Props = {
    href: string;
    target?: HTMLAttributeAnchorTarget,
    children?: React.ReactNode,
    icon?: string
    iconStyle?: CSSProperties
}

export default function ExtLink({
    href,
    target = "_self",
    children,
    icon = "ArrowTopRight",
    iconStyle = {}
}: Props) {
    return (
        <a href={href} target={target} className="flex items-center hover:underline">
            <Image
              src={`/images/${icon}.svg`}
              width={16}
              height={16}
              className="shrink-0"
              style={{width: '10px', height: '10px', ...iconStyle}}
              alt=""
            />
            <span className="pl-2">{children}</span>
        </a>
    )
}