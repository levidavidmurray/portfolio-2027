import Image from "next/image";
import Link from "next/link";
import { IconType } from "react-icons";

type Props = {
    children: React.ReactNode;
    className?: string;
    href: string;
    icon?: string;
    iconComponent?: IconType;
    selected?: boolean;
}

export default function HomePanelButton(props: Props) {
    const { href, icon, iconComponent: Icon, children, selected } = props;
    const size = '24px';

    return (
        <Link
          href={href}
          scroll={false}
          aria-current={selected ? "page" : undefined}
          className={`text-left py-1 pl-3 flex home-panel-button ${selected ? "selected" : ""}`}
        >
            {icon && 
                <Image
                    src={`/images/${icon}.svg`}
                    width={16}
                    height={16}
                    className="shrink-0 relative top-[2]"
                    style={{ width: size, height: size }}
                    alt=""
                />
            }
            <div className="flex items-center">
                {Icon && <Icon className="" size={24} />}
            </div>
            <span className="pl-4">{children}</span>
            {selected &&
                <Image
                    src={`/images/ArrowTopRight.svg`}
                    width={16}
                    height={16}
                    className="shrink-0 relative top-[7] ml-auto mr-6 max-xl:hidden"
                    style={{ width: '14px', height: '14px', transform: 'rotate(45deg)' }}
                    alt=""
                />
            }
        </Link>
    );
}
