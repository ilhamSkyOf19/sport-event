import { ArrowRight, Calendar, MapPin } from "lucide-react";
import Label from "../../../components/ui/texts/Label";
import LabelIcon from "../../../components/ui/texts/LabelIcon";
import {
  formatDateIndonesia,
  getCaborLabel,
  getStatusEventLabel,
} from "../../../utils/utils";
import useEventDetailSectionOne from "./useEventDetailSectionOne";
import CountDownComponent from "./CountDownComponent";
import ButtonPrimary from "../../../components/ui/buttons/ButtonPrimary";
import BreadCrumbs from "../../../components/ui/BreadCrumbs";

const EventDetailSectionOne = () => {
  const { eventDetail } = useEventDetailSectionOne();

  return (
    <section id="home" className="bg-dark-surface pb-space-md w-full pt-32">
      <div className="section-max gap-space-sm lg:gap-space-lg px-space-sm flex w-full flex-col items-start justify-start lg:flex-row lg:items-center lg:justify-end">
        {eventDetail && (
          <>
            <div className="gap-space-sm flex w-full flex-col items-start justify-start lg:flex-1">
              <div className="gap-space-xs flex w-full flex-col items-start justify-start">
                <BreadCrumbs
                  navigation={[
                    { label: "Events", link: "/event" },
                    {
                      label: eventDetail.eventName,
                      link: `/event/${eventDetail.eventId}`,
                    },
                  ]}
                />
                <div className="gap-space-xs mt-space-xs flex flex-row items-center justify-start">
                  <Label
                    label={`${getCaborLabel(eventDetail.category)} event`}
                  />
                  {eventDetail.raceCategories.some(
                    (item) => item.status === 3,
                  ) && (
                    <Label
                      label={`${getStatusEventLabel(2)}`}
                      customBg="bg-emerald-100"
                      customColorText="text-emerald-700"
                    />
                  )}
                </div>

                <h1 className="font-instrument-sans text-surface text-4xl font-extrabold uppercase lg:text-5xl">
                  {eventDetail.eventName}
                </h1>
              </div>

              <span className="text-outline text-md leading-7 font-medium">
                {eventDetail.description}
              </span>

              <div className="gap-space-xs my-space-xs flex w-full flex-row items-center justify-start">
                <LabelIcon
                  icon={Calendar}
                  text={{
                    value: formatDateIndonesia(eventDetail.date),
                    customColorText: "text-outline",
                  }}
                />
                <LabelIcon
                  icon={MapPin}
                  text={{
                    value: eventDetail.startPoint,
                    customColorText: "text-outline",
                  }}
                />
              </div>

              <CountDownComponent targetDate={eventDetail.date} />

              <ButtonPrimary
                icon={ArrowRight}
                label="daftar sekarang"
                callBack={() => {}}
              />
            </div>

            <div className="w-full lg:flex lg:flex-1 lg:justify-end">
              <div className="mt-space-xs border-outline-dark h-60 w-full overflow-hidden rounded-md border md:h-130 lg:h-90 lg:w-[80%]">
                <img
                  src={eventDetail.img}
                  alt="poster event"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default EventDetailSectionOne;
