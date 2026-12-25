import { cabor, statusEvent } from "./constant";

export const getCaborLabel = (id: number): string => {
  return cabor.find((item) => item.id === id)?.label ?? "Tidak diketahui";
};

export const getStatusEventLabel = (value: number): string => {
  return (
    statusEvent.find((item) => item.value === value)?.label ??
    "Status tidak diketahui"
  );
};

export const formatDateIndonesia = (date: Date): string => {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};
