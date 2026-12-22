import type { EventRun } from "../models/eventRun.model";

// Poster event
import posterMetroMerdeka from "../assets/poster/Metro Merdeka 5K Fun Run.webp";
import posterMetroCity from "../assets/poster/Metro City Run 2027.webp";
import posterMetroNight from "../assets/poster/Metro Night Run 2027.webp";

export const eventRunData: EventRun[] = [
  {
    id: "metro-merdeka-5k",
    title: "Metro Merdeka 5K Fun Run",
    category: "running",
    status: "pendaftaran dibuka",
    statusColor: {
      bg: "bg-emerald-100",
      text: "text-emerald-700",
    },
    distance: "5K",
    date: "17 Agustus 2027",
    location: "Taman Merdeka, Kota Metro",
    deadline: "10 Agustus 2027",
    price: 125000,
    poster: posterMetroMerdeka,
  },
  {
    id: "metro-city-run",
    title: "Metro City Run 2027",
    category: "running",
    status: "pendaftaran dibuka",
    statusColor: {
      bg: "bg-emerald-100",
      text: "text-emerald-700",
    },
    distance: "5K / 10K",
    date: "24 Mei 2027",
    location: "Lapangan Samber, Kota Metro",
    deadline: "15 Mei 2027",
    price: 150000,
    poster: posterMetroCity,
  },
  {
    id: "metro-night-run",
    title: "Metro Night Run 2027",
    category: "running",
    status: "segera dibuka",
    statusColor: {
      bg: "bg-amber-100",
      text: "text-amber-800",
    },
    distance: "7.5K",
    date: "12 September 2027",
    location: "Jl. Jend. Sudirman, Kota Metro",
    deadline: "1 September 2027",
    price: 175000,
    poster: posterMetroNight,
  },
];
