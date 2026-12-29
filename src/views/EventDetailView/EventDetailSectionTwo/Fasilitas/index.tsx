import type { FC } from "react";
import type {
  EventFacility,
  EventRaceKit,
} from "../../../../models/eventSportDetail.model";
import Label from "../../../../components/ui/texts/LabelTitleSection";
import CardJersey from "./CardJersey";
import CardBenefit from "./CardBenefit";
import CardMedali from "./CardMedali";

type Props = {
  raceKits: EventRaceKit[];
  benefits: EventFacility[];
};

const Fasilitas: FC<Props> = ({ raceKits, benefits }) => {
  const dataJersey = raceKits.find((item) => item.id === "jersey");
  const dataMedali = raceKits.find((item) => item.id === "medal");
  return (
    <div
      id="race-category"
      className="gap-space-md flex w-full flex-col items-start justify-start"
    >
      <Label label="prlengkapan peserta" title="race kit & fasilitas" />

      <div className="gap-space-sm flex w-full flex-col items-start justify-start">
        <div className="gap-space-sm grid w-full grid-cols-1 md:grid-cols-2">
          {dataJersey && <CardJersey data={dataJersey} />}
          {dataMedali && <CardMedali data={dataMedali} />}
        </div>

        <div className="gap-space-xs grid w-full grid-cols-2 md:grid-cols-4">
          {benefits.map((benefit, index) => (
            <CardBenefit key={index} benefit={benefit} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Fasilitas;
