import { ArrowRight, Calendar, MapPin } from "lucide-react";
import Label from "../../../components/ui/texts/Label";
import LabelIcon from "../../../components/ui/texts/LabelIcon";
import { getCaborLabel } from "../../../utils/utils";
import CountDownComponent from "./CountDownComponent";
import ButtonPrimary from "../../../components/ui/buttons/ButtonPrimary";
import BreadCrumbs from "../../../components/ui/BreadCrumbs";
import { formatDateIndonesia } from "../../../utils/format";

type Props = {
  eventId: number;
  eventName: string;
  category: number;
  description: string;
  date: Date;
  startPoint: string;
  img: string;
  isActiveStatusDibuka: boolean;
};

const EventDetailSectionOne = ({
  eventId,
  eventName,
  category,
  description,
  date,
  startPoint,
  img,
  isActiveStatusDibuka,
}: Props) => {
  return (
    <section id="home" className="bg-dark-surface pb-space-md w-full pt-32">
      <div className="section-max gap-space-sm lg:gap-space-lg px-space-sm flex w-full flex-col items-start justify-start lg:flex-row lg:items-center lg:justify-end">
        <div className="gap-space-sm flex w-full flex-col items-start justify-start lg:flex-1">
          <div className="gap-space-xs flex w-full flex-col items-start justify-start">
            <BreadCrumbs
              navigation={[
                { label: "Events", link: "/event" },
                {
                  label: eventName,
                  link: `/event/${eventId}`,
                },
              ]}
            />

            <div className="gap-space-xs mt-space-xs flex flex-row items-center justify-start">
              <Label label={`${getCaborLabel(category)} event`} />

              {isActiveStatusDibuka && (
                <Label
                  label="Pendaftaran Dibuka"
                  customBg="bg-emerald-100"
                  customColorText="text-emerald-700"
                />
              )}
            </div>

            <h1 className="font-instrument-sans text-surface text-4xl font-extrabold uppercase lg:text-5xl">
              {eventName}
            </h1>
          </div>

          <span className="text-outline text-md leading-7 font-medium">
            {description}
          </span>

          <div className="gap-space-xs my-space-xs flex w-full flex-row items-center justify-start">
            <LabelIcon
              icon={Calendar}
              text={{
                value: formatDateIndonesia(date),
                customColorText: "text-outline",
              }}
            />

            <LabelIcon
              icon={MapPin}
              text={{
                value: startPoint,
                customColorText: "text-outline",
              }}
            />
          </div>

          <CountDownComponent targetDate={date} />

          <ButtonPrimary
            icon={ArrowRight}
            label="daftar sekarang"
            callBack={() => {}}
          />
        </div>

        <div className="w-full lg:flex lg:flex-1 lg:justify-end">
          <div className="mt-space-xs border-outline-dark h-60 w-full overflow-hidden rounded-md border md:h-130 lg:h-90 lg:w-[80%]">
            <img
              src={img}
              alt={`Poster ${eventName}`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetailSectionOne;
