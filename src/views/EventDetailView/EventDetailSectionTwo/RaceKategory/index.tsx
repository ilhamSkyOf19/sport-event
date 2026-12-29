import type { FC } from "react";
import Label from "../../../../components/ui/texts/LabelTitleSection";
import { formatCurrency, formatNumber } from "../../../../utils/format";
import { Check, MoveRight } from "lucide-react";
import type { EventRaceCategory } from "../../../../models/eventSportDetail.model";
import LabelStatusEvent from "../../../../components/ui/texts/LabelStatusEvent";
import { cn } from "../../../../utils/cn";

type Props = {
  raceCategori: EventRaceCategory[];
  raceChoose: EventRaceCategory | null;
  handleSetRaceChoose: (value: string) => void;
};

const RaceKategory: FC<Props> = ({
  raceCategori,
  handleSetRaceChoose,
  raceChoose,
}) => {
  return (
    <div
      id="race-category"
      className="gap-space-md flex w-full flex-col items-start justify-start"
    >
      <Label label="pilihan kategori" title="race category" />

      <div className="gap-space-sm pt-space-xs grid w-full grid-cols-1 md:grid-cols-2">
        {raceCategori.map((item, index) => (
          <CardRace
            key={index}
            data={item}
            isChoose={item.id === raceChoose?.id}
            handleSetChoose={() => handleSetRaceChoose(item.id)}
          />
        ))}
      </div>
    </div>
  );
};

type CardRaceProps = {
  data: EventRaceCategory;
  isChoose?: boolean;
  handleSetChoose: () => void;
};

const CardRace: FC<CardRaceProps> = ({
  data: {
    description,
    name,
    price,
    quota,
    remainingQuota,
    status,
    discipline,
    distance,
    teamSize,
  },
  handleSetChoose,
  isChoose,
}) => {
  const finalDistance: string | null = distance ? `${distance} KM` : null;

  const finalTeamSize: string | null = teamSize
    ? `${formatNumber(teamSize)} Orang`
    : null;

  const finalDiscipline: string | null = discipline
    ? discipline.toUpperCase()
    : null;

  return (
    <div
      className={cn(
        "border-outline gap-space-xs p-space-sm col-span-1 flex flex-col items-start justify-start rounded-md border",
        isChoose
          ? "border-primary border-2"
          : "hover:border-primary transition-all duration-200 ease-in-out",
      )}
    >
      <div className="flex w-full flex-row items-center justify-between">
        <LabelRace
          label={
            finalDistance ??
            finalTeamSize ??
            finalDiscipline ??
            "Tidak Tersedia"
          }
        />
        <LabelStatusEvent status={status} />
      </div>

      <div className="gap-space-xs flex w-full flex-col items-start justify-start">
        <span className="text-2xl font-extrabold uppercase">{name}</span>
        <span className="text-gray-text text-xs leading-5">{description}</span>
      </div>

      <div className="gap-space-xs border-outline py-space-sm flex w-full flex-row items-start justify-between border-t border-b">
        <p className="text-gray-text text-sm font-medium">
          Kuota:{" "}
          <span className="text-dark-surface font-bold">
            {formatNumber(quota)}
          </span>{" "}
          <span className="text-dark-surface font-bold">
            {distance ? "Peserta" : "Tim"}
          </span>
        </p>

        <p className="text-gray-text text-sm font-medium">
          Sisa:{" "}
          <span className="text-primary font-bold">
            {formatNumber(remainingQuota)} Slot
          </span>{" "}
        </p>
      </div>

      <div className="flex w-full flex-row items-center justify-between">
        <span className="text-xl font-extrabold">{formatCurrency(price)}</span>

        <button
          type="button"
          className="text-primary flex flex-row items-center justify-start gap-1 hover:underline"
          onClick={() => handleSetChoose()}
          disabled={isChoose}
        >
          <span className="text-xs font-bold uppercase">
            {isChoose ? "terpilih" : "pilih kategori"}
          </span>
          {isChoose ? <Check size={12} /> : <MoveRight size={12} />}
        </button>
      </div>
    </div>
  );
};

type LabelRaceProps = {
  label: string;
};
const LabelRace: FC<LabelRaceProps> = ({ label }) => {
  return (
    <span className="font-source-code-pro text-surface px-space-xs bg-dark-surface rounded-sm py-1 text-xs font-medium">
      {label}
    </span>
  );
};

export default RaceKategory;
