import type { LucideIcon } from "lucide-react";
import { type FC } from "react";
import { cn } from "../../../../utils/cn";

type Props = {
  icon: LucideIcon;
  small?: boolean;
  itemsStart?: boolean;
  text: {
    bold?: boolean;
    label?: string;
    value: string;
    linkBlank?: string;
    grayValue?: boolean;
    customColorText?: string;
  };
};
const LabelIcon: FC<Props> = ({ icon: Icon, text, small, itemsStart }) => {
  return (
    <div
      className={cn(
        "gap-space-xs flex flex-row justify-start",
        itemsStart
          ? "items-start"
          : text.label
            ? "items-start"
            : "items-center",
      )}
    >
      <Icon
        size={small ? 16 : 22}
        className={cn("text-primary", small ? "stroke-2" : "stroke-3")}
      />

      <div className="flex flex-col items-start justify-start">
        {text.label && (
          <span className="text-gray-text text-xs font-bold tracking-wider">
            {text.label}
          </span>
        )}

        {text.linkBlank ? (
          <a
            className={cn(
              "hover:text-primary active:text-primary transition-all duration-200 ease-in-out",
              text.bold ? "font-semibold" : "font-medium",
              small ? "text-xs" : "text-md",
              text.customColorText ??
                (text.grayValue ? "text-gray-text" : "text-dark-surface"),
            )}
            href={text.linkBlank}
            target="_blank"
            rel="noopener noreferrer"
          >
            {text.value}
          </a>
        ) : (
          <span
            className={cn(
              text.bold ? "font-semibold" : "font-medium",
              small ? "text-xs" : "text-md",
              text.customColorText ??
                (text.grayValue ? "text-gray-text" : "text-dark-surface"),
            )}
          >
            {text.value}
          </span>
        )}
      </div>
    </div>
  );
};

export default LabelIcon;
