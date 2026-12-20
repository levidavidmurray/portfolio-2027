import Image from "next/image"

type Props = {

}

export default function ExtLink({
    children,
    icon = "ArrowTopRight"
}: {
    children?: React.ReactNode,
    icon?: String
}) {
    return (
        <a href="#" className="flex">
            <Image src={`/images/${icon}.svg`}
              width={16}
              height={16}
              className="shrink-0"
              alt=""
            />
            <span className="pl-1">{children}</span>
        </a>
    )
}