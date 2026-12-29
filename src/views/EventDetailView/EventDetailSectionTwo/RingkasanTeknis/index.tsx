import { type FC } from "react";
import {
  formatArrayWithAnd,
  formatDateIndonesia,
  formatPriceRange,
} from "../../../../utils/format";
import {
  Banknote,
  BuildingComplex,
  CalendarDayFirst,
  Flag,
  Route,
  Shapes,
  Timer,
  UserGroup,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../../../utils/cn";
import { formatNumber } from "../../../../utils/format";
import Label from "../../../../components/ui/texts/LabelTitleSection";

type Props = {
  organizer: string;
  date: Date;
  time: string;
  startPoint: string;
  quota: number;
  prices: number[];
  teamSizes?: number[];
  distance?: number[];
  discipline?: Array<"single" | "double" | "mixed">;
  nameCategory: string[];
  registrationDeadline: Date;
};
const RingkasanTeknis: FC<Props> = ({
  date,
  organizer,
  prices,
  quota,
  startPoint,
  discipline,
  teamSizes,
  time,
  nameCategory,
  distance,
  registrationDeadline,
}) => {
  return (
    <div className="gap-space-md flex w-full flex-col items-start justify-start">
      <Label label="ringkasan teknis" title="informasi event" />

      <div className="gap-space-xs grid w-full grid-cols-1 md:grid-cols-2">
        <CardRingkasanTeknis
          icon={BuildingComplex}
          label="penyelenggara"
          value={{ text: organizer }}
        />
        <CardRingkasanTeknis
          icon={CalendarDayFirst}
          label="tanggal & waktu"
          value={{ text: `${formatDateIndonesia(date)} - ${time}` }}
        />
        <CardRingkasanTeknis
          icon={Flag}
          label={teamSizes && discipline ? "lokasi" : "lokasi & titik start"}
          value={{ text: startPoint }}
        />
        <CardRingkasanTeknis
          icon={Shapes}
          label="kategori lomba"
          value={{
            text: formatArrayWithAnd(nameCategory),
          }}
        />

        {distance && distance.length > 0 && (
          <CardRingkasanTeknis
            icon={Route}
            label="jarak tempuh"
            value={{
              text: formatArrayWithAnd(distance.map((item) => `${item} KM`)),
            }}
          />
        )}

        {discipline && discipline.length > 0 && (
          <CardRingkasanTeknis
            icon={Route}
            label="sektor"
            value={{
              uppercase: true,
              text: formatArrayWithAnd(discipline),
            }}
          />
        )}

        {teamSizes && teamSizes.length > 0 && (
          <CardRingkasanTeknis
            icon={Route}
            label="ukuran tim"
            value={{
              text: `${formatArrayWithAnd(teamSizes)} Orang`,
            }}
          />
        )}

        <CardRingkasanTeknis
          icon={UserGroup}
          label="kuota peserta"
          value={{
            text: `${formatNumber(quota)} Peserta`,
          }}
        />

        <CardRingkasanTeknis
          icon={Banknote}
          label="biaya pendaftaran"
          value={{
            text: formatPriceRange(prices),
          }}
        />

        <CardRingkasanTeknis
          icon={Timer}
          label="deadline pendaftaran"
          value={{
            text: formatDateIndonesia(registrationDeadline),
          }}
        />
      </div>
    </div>
  );
};

type CardRingkasanTeknisProps = {
  label: string;
  icon: LucideIcon;
  value: {
    text: string;
    uppercase?: boolean;
  };
};
const CardRingkasanTeknis: FC<CardRingkasanTeknisProps> = ({
  icon: Icon,
  label,
  value,
}) => {
  return (
    <div className="p-space-sm bg-surface-container border-outline gap-space-sm col-span-1 flex flex-row items-start justify-start rounded-md border">
      <Icon className="text-primary shrink-0" size={20} />
      <div className="flex flex-col items-start justify-start">
        <span className="text-gray-text text-xs font-bold uppercase">
          {label}
        </span>
        <span
          className={cn("text-md font-bold", value.uppercase && "uppercase")}
        >
          {value.text}
        </span>
      </div>
    </div>
  );
};

export default RingkasanTeknis;
