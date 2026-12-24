import {
  Football,
  Grip,
  PersonCycling,
  PersonRunning,
  Shuttlecock,
  Volleyball,
} from "lucide-react";
import type { CaborForComponent } from "../models/cabor.model";

export const cabor: CaborForComponent[] = [
  {
    id: 1,
    icon: Grip,
    label: "Semua Cabor",
    count: 7,
  },
  {
    id: 2,
    icon: PersonRunning,
    label: "Running",
    count: 7,
  },
  {
    id: 3,
    icon: PersonCycling,
    label: "Cycling",
    count: 0,
  },
  {
    id: 4,
    icon: Football,
    label: "Football",
    count: 0,
  },
  {
    id: 5,
    icon: Shuttlecock,
    label: "Badminton",
    count: 0,
  },
  {
    id: 6,
    icon: Volleyball,
    label: "Volleyball",
    count: 0,
  },
];

export const statusEvent: { label: string; value: number }[] = [
  {
    label: "Semua Status",
    value: 1,
  },
  {
    label: "Tersedia & Akan Datang",
    value: 2,
  },
  {
    label: "Pendaftaran Dibuka",
    value: 3,
  },
  {
    label: "Segera Dibuka",
    value: 4,
  },
  {
    label: "Sudah Lewat / Selesai",
    value: 5,
  },
];

export const jarakLomba: { label: string; value: number }[] = [
  {
    label: "Semua",
    value: 1,
  },
  {
    label: "5K",
    value: 2,
  },
  {
    label: "7.5K",
    value: 3,
  },
  {
    label: "10K",
    value: 4,
  },
];
