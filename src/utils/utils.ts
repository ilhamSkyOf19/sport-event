import {
  Camera,
  CircleDot,
  CircleHelp,
  ClipboardCheck,
  Droplets,
  HeartPulse,
  MapPin,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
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

type StatusStyle = {
  bg: string;
  text: string;
};

export const getStyleStatusEvent = (status: number): StatusStyle => {
  const styles: Record<number, StatusStyle> = {
    2: {
      bg: "bg-blue-100",
      text: "text-blue-700",
    },
    3: {
      bg: "bg-emerald-100",
      text: "text-emerald-700",
    },
    4: {
      bg: "bg-amber-100",
      text: "text-amber-700",
    },
    5: {
      bg: "bg-gray-100",
      text: "text-gray-700",
    },
  };

  return (
    styles[status] ?? {
      bg: "bg-gray-100",
      text: "text-gray-700",
    }
  );
};

export const getIcon = (value: string): { Icon: LucideIcon } => {
  let Icon;

  switch (value) {
    case "droplets":
      Icon = Droplets;
      break;

    case "heart-pulse":
      Icon = HeartPulse;
      break;

    case "shield-check":
      Icon = ShieldCheck;
      break;

    case "camera":
      Icon = Camera;
      break;

    case "wrench":
      Icon = Wrench;
      break;

    case "map-pin":
      Icon = MapPin;
      break;

    case "clipboard-check":
      Icon = ClipboardCheck;
      break;

    case "circle-dot":
      Icon = CircleDot;
      break;

    default:
      Icon = CircleHelp;
      break;
  }

  return { Icon };
};
