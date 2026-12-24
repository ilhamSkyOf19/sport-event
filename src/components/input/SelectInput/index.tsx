import { ChevronDown } from "lucide-react";
import type { FC } from "react";
import { cn } from "../../../utils/cn";

type Props = {
  data: { value: string | number; label: string }[];
  customWidth?: string;
  placeholder?: string;
  select: string | number | null;
  handleSelect: (value: string | number) => void;
};

const SelectInput: FC<Props> = ({
  data,
  customWidth = "w-full",
  placeholder,
  select,
  handleSelect,
}) => {
  return (
    <div className={cn("relative", customWidth)}>
      <select
        value={select ?? ""}
        onChange={(e) => handleSelect(e.target.value)}
        className="bg-surface px-space-sm border-outline focus:ring-primary h-11 w-full cursor-pointer appearance-none rounded-sm border text-sm outline-none focus:ring-2"
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {data.map((item, index) => (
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
