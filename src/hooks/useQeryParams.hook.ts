import { useSearchParams } from "react-router-dom";

type QueryType = "number" | "string";

type QueryParamsOptions = {
  name: string;
  type?: QueryType;
  defaultValue?: string | number;
};

const useQueryParams = ({
  name,
  type = "string",
  defaultValue,
}: QueryParamsOptions) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawValue = searchParams.get(name);

  const value =
    rawValue === null
      ? (defaultValue ?? null)
      : type === "number"
        ? Number(rawValue)
        : rawValue;

  const setValue = (newValue: string | number) => {
    if (type === "number" && !Number.isFinite(Number(newValue))) return;

    setSearchParams((currentParams) => {
      const params = new URLSearchParams(currentParams);

      if (newValue === "") {
        params.delete(name);
      } else {
        params.set(name, String(newValue));
      }

      return params;
    });
  };

  const resetValue = () => {
    setSearchParams((currentParams) => {
      const params = new URLSearchParams(currentParams);
      params.delete(name);
      return params;
    });
  };

  return {
    value,
    setValue,
    resetValue,
  };
};

export default useQueryParams;
