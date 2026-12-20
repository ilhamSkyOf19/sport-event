import type { FC } from "react";
import { cn } from "../../../../utils/cn";
import type { LucideIcon } from "lucide-react";

type Props = {
  type?: "button" | "submit";
  label: string;
  classWidth?: string;
  classHeight?: string;
  classBg?: string;
  classTextColor?: string;
  reverseIcon?: boolean;
  icon?: LucideIcon;
  customSizeIcon?: number;
  customStrokeIcon?: string;
  outlineStyle?: boolean;
};
const ButtonPrimary: FC<Props> = ({
  type = "button",
  label,
  classHeight,
  classWidth,
  classBg = "bg-primary",
  classTextColor = "text-surface",
  reverseIcon,
  icon: Icon,
  customSizeIcon = 22,
  customStrokeIcon = "stroke-3",
  outlineStyle,
}) => {
  return (
    <button
      type={type}
      className={cn(
        "gap-space-xs flex flex-row items-center justify-start rounded-sm border border-transparent",
        "hover:bg-surface hover:text-dark-surface",
        "active:bg-surface active:text-dark-surface",
        "transition-all duration-200 ease-in-out",
        outlineStyle ? "border-surface hover:border-transparent" : classBg,
        !classHeight && !classHeight && "px-space-sm h-12",
        classTextColor,
        classHeight,
        classWidth,
        reverseIcon,
      )}
    >
      <span className="text-sm font-bold uppercase">{label}</span>

      {Icon && <Icon size={customSizeIcon} className={customStrokeIcon} />}
    </button>
  );
};

export default ButtonPrimary;
