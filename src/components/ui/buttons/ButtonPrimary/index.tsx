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
  hoverBlack?: boolean;
  customOutlineColor?: string;
  callBack?: () => void;
  disabled?: boolean;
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
  hoverBlack,
  customOutlineColor = "border-surface",
  callBack,
  disabled,
}) => {
  return (
    <button
      disabled={disabled}
      type={type}
      onClick={() => callBack?.()}
      className={cn(
        "gap-space-xs flex shrink-0 flex-row items-center justify-center rounded-sm border border-transparent disabled:cursor-not-allowed disabled:opacity-50",
        hoverBlack
          ? "hover:bg-dark-surface hover:text-surface active:bg-dark-surface active:text-surface"
          : "hover:bg-surface hover:text-dark-surface active:bg-surface active:text-dark-surface",
        "transition-all duration-200 ease-in-out",
        outlineStyle
          ? ` ${customOutlineColor} hover:border-transparent`
          : classBg,
        !classHeight && !classHeight && "px-space-sm h-12",
        classTextColor,
        classHeight,
        classWidth,
        reverseIcon && "flex-row-reverse",
      )}
    >
      <span className="font-instrument-sans text-sm font-bold uppercase">
        {label}
      </span>

      {Icon && <Icon size={customSizeIcon} className={customStrokeIcon} />}
    </button>
  );
};

export default ButtonPrimary;
