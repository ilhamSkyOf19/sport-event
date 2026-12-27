import type { FC } from "react";
import type { EventFacility } from "../../../../../models/eventSportDetail.model";
import { getIcon } from "../../../../../utils/utils";

type Props = {
  benefit: EventFacility;
};
const CardBenefit: FC<Props> = ({ benefit }) => {
  const { Icon } = getIcon(benefit.icon);

  return (
    <div className="gap-space-xs p-space-xs border-outline col-span-1 flex flex-col items-start justify-start rounded-md border">
      <div className="flex w-full flex-col items-start justify-start gap-1">
        <Icon className="text-primary stroke-3" />
        <span className="text-md font-semibold">{benefit.name}</span>
      </div>

      <span className="text-outline-dark text-xs">{benefit.description}</span>
    </div>
  );
};

export default CardBenefit;
