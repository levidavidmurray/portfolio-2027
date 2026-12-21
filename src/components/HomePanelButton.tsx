import { ProjectData } from "@/app/page";
import Image from "next/image";
import { IconType } from "react-icons";

type Props = {
    children: React.ReactNode;
    onPress?: () => void;
    icon?: string;
    iconComponent?: IconType;
    className?: string;
    selected?: boolean;
}

export default function HomePanelButton(props: Props) {
    const { onPress, className, icon, iconComponent: Icon, children, selected } = props;
    const size = '24px';

    return (
        <button onClick={onPress} className={`text-left py-1 pl-3 flex home-panel-button ${className}`}>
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
            <span className="pl-4 text-lg">{children}</span>
            {selected &&
                <Image
                    src={`/images/ArrowTopRight.svg`}
                    width={16}
                    height={16}
                    className="shrink-0 relative top-[7] ml-auto mr-6"
                    style={{ width: '14px', height: '14px', transform: 'rotate(45deg)' }}
                    alt=""
                />
            }
        </button>
    );
}
