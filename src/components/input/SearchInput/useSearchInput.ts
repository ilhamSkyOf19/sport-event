import { useState } from "react";

const useSearchInput = () => {
  const [searchValue, setSearchValue] = useState<string>("");

  const handleSetSearchValue = (value: string) => {
    setSearchValue(value);
  };

  const handleReset = () => {
    setSearchValue("");
  };

  return { searchValue, handleSetSearchValue, handleReset };
};

export default useSearchInput;
