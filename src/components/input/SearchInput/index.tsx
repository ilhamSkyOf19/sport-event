import { SearchIcon, X } from "lucide-react";
import type { FC } from "react";
import { cn } from "../../../utils/cn";

type Props = {
  placeholder: string;
  customWidth?: string;
  customBg?: string;
  search: string;
  handleSetSearch: (value: string) => void;
  handleReset: () => void;
};
const SearchInput: FC<Props> = ({
  placeholder,
  customWidth = "w-full",
  customBg = "bg-surface",
  handleSetSearch,
  search,
  handleReset,
}) => {
  return (
    <div
      className={cn(
        "border-outline gap-space-sm px-space-xs focus-within:ring-primary flex h-11 flex-row items-center justify-start rounded-sm border focus-within:ring-2",
        customWidth,
        customBg,
      )}
    >
      <label htmlFor="input" className="">
        <SearchIcon size={18} />
      </label>

      <input
        name="input"
        type="text"
        value={search}
        onChange={(e) => handleSetSearch(e.target.value)}
        className="placeholder:text-gray-text h-full w-full text-sm outline-none"
        placeholder={placeholder}
      />

      <div className="h-full">
        {search !== "" && (
          <button
            type="button"
            onClick={() => handleReset()}
            className="flex h-full w-8 items-center justify-center"
          >
            <X size={14} className="stroke-3" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchInput;
