import { type FC } from "react";
import { formatTimelineDate } from "../../../../utils/format";
import type { EventTimeline } from "../../../../models/eventSportDetail.model";
import { Dot } from "lucide-react";
import Label from "../../../../components/ui/texts/LabelTitleSection";

type Props = {
  timeline: EventTimeline[];
};
const Timeline: FC<Props> = ({ timeline }) => {
  return (
    <div
      id="race-route"
      className="gap-space-md flex w-full flex-col items-start justify-start"
    >
      <Label label="rundown kegiatan" title="timeline event" />

      <div className="pl-space-xs w-full">
        <div className="gap-space-sm pl-space-sm py-space-xs border-primary flex w-full flex-col items-start justify-start border-l-2">
          {timeline.map((item, index) => (
            <div
              key={index}
              className="flex w-full flex-col items-start justify-start"
            >
              <div className="gap-space-xs flex w-full flex-row items-center justify-start">
                <span className="text-primary font-source-code-pro text-sm font-semibold">
                  {formatTimelineDate(item.date)}
                </span>

                {item.time.length > 0 && (
                  <>
                    <Dot size={18} className="text-primary" />
                    <span className="text-primary font-source-code-pro text-md font-semibold">
                      {item.time[0]}
                    </span>
                  </>
                )}
              </div>
              <span className="text-lg font-bold">{item.title}</span>
              <span className="text-gray-text text-xs">{item.description}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;
