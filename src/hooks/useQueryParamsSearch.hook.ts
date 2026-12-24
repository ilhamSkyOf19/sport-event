import { useState } from "react";
import { useSearchParams } from "react-router-dom";

type FilterSearchReturn = {
  search: string;
  handleSetSearch: (val: string) => void;
  handleResetSearch: () => void;
};

const useQueryParamsSearch = (
  pageParamName = "page",
  useUrlState = true,
): FilterSearchReturn => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [localSearch, setLocalSearch] = useState("");

  const search = useUrlState
    ? (searchParams.get("search") ?? "").toLowerCase()
    : localSearch;

  const handleSetSearch = (val: string) => {
    const value = val.toLowerCase();

    if (!useUrlState) {
      setLocalSearch(value === "semua" ? "" : value);
      return;
    }

    if (search === (value === "semua" ? "" : value)) return;

    setSearchParams((currentParams) => {
      const params = new URLSearchParams(currentParams);

      params.set(pageParamName, "1");

      if (value === "semua" || value === "") {
        params.delete("search");
      } else {
        params.set("search", value);
      }

      return params;
    });
  };

  const handleResetSearch = () => {
    if (!useUrlState) {
      setLocalSearch("");
      return;
    }

    setSearchParams((currentParams) => {
      const params = new URLSearchParams(currentParams);

      params.delete("search");
      params.set(pageParamName, "1");

      return params;
    });
  };

  return {
    search,
    handleSetSearch,
    handleResetSearch,
  };
};

export default useQueryParamsSearch;
