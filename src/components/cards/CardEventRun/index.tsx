import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import Label from "../../ui/texts/Label";
import LabelIcon from "../../ui/texts/LabelIcon";
import { formatCurrency } from "../../../utils/format";
import type { EventRun } from "../../../models/eventRun.model";

interface CardEventRunProps {
  event: EventRun;
}

const CardEventRun = ({ event }: CardEventRunProps) => {
  return (
    <div className="border-outline hover:border-primary bg-surface col-span-1 flex flex-col items-start justify-between overflow-hidden rounded-sm border transition-all duration-200 ease-in-out">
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
          <Label label={event.category} />
        </div>
      </div>

      {/* Informasi Event */}
      <div className="p-space-sm gap-space-xs flex w-full flex-col items-start justify-start">
        <div className="flex w-full flex-row items-center justify-between">
          <Label
            label={event.status}
            customBg={event.statusColor.bg}
            customColorText={event.statusColor.text}
          />

          <span className="text-outline-dark text-xs font-bold">
            {event.distance}
          </span>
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
    </div>
  );
};

export default CardEventRun;
