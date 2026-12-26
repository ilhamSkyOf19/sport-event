import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import Label from "../../ui/texts/Label";
import LabelIcon from "../../ui/texts/LabelIcon";
import { formatCurrency } from "../../../utils/format";
import type { EventSport } from "../../../models/eventSport.model";
import { Fragment } from "react";
import { cn } from "../../../utils/cn";
import { Link } from "react-router-dom";

const categoryLabel: Record<number, string> = {
  2: "Running",
  3: "Cycling",
  4: "Football",
  5: "Badminton",
  6: "Volleyball",
};

export const distanceLabel: Record<number, string> = {
  2: "5K",
  3: "10K",
  4: "7.5K",
};

interface CardEventSportProps {
  event: EventSport;
}

const CardEventSport = ({ event }: CardEventSportProps) => {
  return (
    <Link
      to={`/event/${event.id}#race-category`}
      className={cn(
        "border-outline hover:border-primary bg-surface col-span-1 flex flex-col items-start justify-between overflow-hidden rounded-md border transition-all duration-200 ease-in-out",
        event.status === 5 && "grayscale",
      )}
    >
      {/* Poster */}
      <div className="group relative h-60 w-full overflow-hidden">
        <img
          loading="lazy"
          src={event.poster}
          className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-102"
          alt={`Poster ${event.title}`}
        />

        {/* Shadow empat pojok */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `
              radial-gradient(ellipse at top left, rgba(0,0,0,0.8), transparent 35%),
              radial-gradient(ellipse at top right, rgba(0,0,0,0.8), transparent 35%),
              radial-gradient(ellipse at bottom left, rgba(0,0,0,0.8), transparent 35%),
              radial-gradient(ellipse at bottom right, rgba(0,0,0,0.8), transparent 35%)
            `,
          }}
        />

        {/* Kategori */}
        <div className="absolute top-2 left-2 z-10">
          <Label
            label={categoryLabel[event.category] ?? "Kategori Tidak Diketahui"}
          />
        </div>
      </div>

      {/* Informasi Event */}
      <div className="p-space-sm gap-space-xs flex w-full flex-col items-start justify-start">
        <div className="flex w-full flex-row items-center justify-between">
          <Label
            label={
              event.status === 2
                ? "Tersedia & Akan Datang"
                : event.status === 3
                  ? "Pendaftaran Dibuka"
                  : event.status === 4
                    ? "Segera Dibuka"
                    : "Sudah Lewat / Selesai"
            }
            customBg={event.statusColor.bg}
            customColorText={event.statusColor.text}
          />

          {event.distance && event.distance.length > 0 && (
            <div className="gap-space-xs font-source-code-pro flex flex-row items-center justify-start">
              {event.distance.map((item, index) => (
                <Fragment key={item}>
                  <span className="text-outline-dark text-xs font-bold">
                    {distanceLabel[item] ?? "Unknown"}
                  </span>

                  {index + 1 !== event.distance!.length && (
                    <span className="text-outline-dark text-xs font-bold">
                      /
                    </span>
                  )}
                </Fragment>
              ))}
            </div>
          )}
        </div>

        <h3 className="font-instrument-sans text-2xl font-extrabold uppercase">
          {event.title}
        </h3>

        <div className="gap-space-xs flex w-full flex-col items-start justify-start">
          <LabelIcon
            small
            icon={Calendar}
            text={{
              value: event.date,
              grayValue: true,
            }}
          />

          <LabelIcon
            small
            icon={MapPin}
            text={{
              value: event.location,
              grayValue: true,
            }}
          />

          <LabelIcon
            small
            icon={Clock}
            text={{
              value: `Deadline: ${event.deadline}`,
              grayValue: true,
            }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="border-outline mt-space-xs bg-surface-container p-space-sm flex w-full flex-row items-center justify-between border-t">
        <span className="font-source-code-pro text-sm font-semibold">
          {formatCurrency(event.price)}
        </span>

        <div className="gap-space-xs group flex cursor-pointer flex-row items-center justify-start">
          <span className="group-hover:text-primary text-sm font-bold capitalize transition-colors duration-200 ease-in-out">
            lihat detail
          </span>

          <ArrowRight
            size={16}
            className="group-hover:text-primary stroke-3 transition-colors duration-200 ease-in-out"
          />
        </div>
      </div>
    </Link>
  );
};

export default CardEventSport;
