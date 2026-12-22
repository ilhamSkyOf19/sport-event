import { ChevronDown } from "lucide-react";
import type { FC } from "react";
import { cn } from "../../../utils/cn";

type Props = {
  placeholder?: string;
  defaultValue?: string;
  select: { value: string; label: string }[];
  customWidth?: string;
};
const SelectInput: FC<Props> = ({
  placeholder,
  select,
  defaultValue,
  customWidth = "w-full",
}) => {
  return (
    <div className={cn("relative", customWidth)}>
      <select
        defaultValue={defaultValue}
        className="bg-surface px-space-sm border-outline focus:ring-primary h-11 w-full cursor-pointer appearance-none rounded-sm border text-sm outline-none focus:ring-2"
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {select.map((item, index) => (
          <option key={index} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-neutral-900" />
    </div>
  );
};

export default SelectInput;
