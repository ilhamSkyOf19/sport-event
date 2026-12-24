import type { FC } from "react";
import { cn } from "../../../utils/cn";

type Props = {
  data: { value: string | number; label: string }[];
  select: string | number | null;
  handleSelect: (value: string | number) => void;
  typeFontFamily?: string;
  typeFontCase?: string;
};
const SelectButtonInput: FC<Props> = ({
  data,
  handleSelect,
  select,
  typeFontCase = "uppercase",
  typeFontFamily = "font-sans",
}) => {
  return (
    <div className="gap-space-xs flex w-full flex-wrap items-start justify-start">
      {data.map((item, index) => {
        const isChoose = item.value === select;

        return (
          <button
            key={index}
            type="button"
            disabled={isChoose}
            className={cn(
              "px-space-xs border-outline hover:border-primary rounded-sm border py-2 text-xs font-bold transition-all duration-200 ease-in-out",
              isChoose ? "bg-dark-surface text-surface" : "bg-surface",
              typeFontCase,
              typeFontFamily,
            )}
            onClick={() => handleSelect(item.value)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
};

export default SelectButtonInput;
