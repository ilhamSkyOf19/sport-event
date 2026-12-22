import type { FC } from "react";
import { cn } from "../../../../utils/cn";

type Props = {
  label: string;
  customBg?: string;
  customColorText?: string;
};
const Label: FC<Props> = ({
  label,
  customBg = "bg-primary",
  customColorText = "text-surface",
}) => {
  return (
    <p
      className={cn(
        "px-space-xs font-instrument-sans rounded-xs py-1 text-xs font-bold uppercase",
        customBg,
        customColorText,
      )}
    >
      {label}
    </p>
  );
};

export default Label;
