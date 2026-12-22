import type { FC } from "react";
import useSelectButtonInput from "./useSelectButtonInput";
import { cn } from "../../../utils/cn";

type Props = {
  select: { value: string; label: string }[];
};
const SelectButtonInput: FC<Props> = ({ select }) => {
  const { event, setEvent } = useSelectButtonInput();

  return (
    <div className="gap-space-xs flex w-full flex-wrap items-start justify-start">
      {select.map((item, index) => {
        const isChoose = item.value === event;

        return (
          <button
            key={index}
            type="button"
            disabled={isChoose}
            className={cn(
              "px-space-xs border-outline hover:border-primary rounded-sm border py-2 text-xs font-bold uppercase transition-all duration-200 ease-in-out",
              isChoose ? "bg-dark-surface text-surface" : "bg-surface",
            )}
            onClick={() => setEvent(item.value)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
};

export default SelectButtonInput;
