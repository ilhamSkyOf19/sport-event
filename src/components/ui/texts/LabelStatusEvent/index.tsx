import type { FC } from "react";
import {
  getStatusEventLabel,
  getStyleStatusEvent,
} from "../../../../utils/utils";
import { cn } from "../../../../utils/cn";

type LabelStatusEventProps = {
  status: number;
};
const LabelStatusEvent: FC<LabelStatusEventProps> = ({ status }) => {
  const style = getStyleStatusEvent(status);

  return (
    <span
      className={cn(
        "px-space-xs rounded-sm py-1 text-xs font-bold",
        style.bg,
        style.text,
      )}
    >
      {getStatusEventLabel(status)}
    </span>
  );
};

export default LabelStatusEvent;
