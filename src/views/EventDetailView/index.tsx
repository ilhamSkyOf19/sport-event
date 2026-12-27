import ButtonPrimary from "../../components/ui/buttons/ButtonPrimary";
import useRemoveHashOnScroll from "../../hooks/useRemoveHashOnScroll";
import useScrollToHash from "../../hooks/useScrollToHash.hook";
import { formatCurrency } from "../../utils/format";
import EventDetailSectionOne from "./EventDetailSectionOne";
import EventDetailSectionTwo from "./EventDetailSectionTwo";
import useEventDetailView from "./useEventDetailView";

const EventDetailView = () => {
  const { eventDetail } = useEventDetailView();

  useScrollToHash();
  useRemoveHashOnScroll();

  return (
    <div className="relative flex w-full flex-col">
      {eventDetail && (
        <>
          <EventDetailSectionOne
            eventId={eventDetail.eventId}
            eventName={eventDetail.eventName}
            category={eventDetail.category}
            description={eventDetail.description}
            date={eventDetail.date}
            startPoint={eventDetail.startPoint}
            img={eventDetail.img}
            isActiveStatusDibuka={eventDetail.raceCategories.some(
              (item) => item.status === 3,
            )}
          />

          <EventDetailSectionTwo eventDetail={eventDetail} />

          <div className="border-outline py-space-xs px-space-sm bg-surface sticky bottom-0 flex w-full flex-row items-center justify-between border-t lg:hidden">
            <div className="flex flex-col items-start justify-start">
              <span className="text-gray-text text-xs font-bold tracking-wider uppercase">
                mulai dari
              </span>
              <span className="text-lg font-black">
                {formatCurrency(
                  Math.min(
                    ...eventDetail.raceCategories.map((item) => item.price),
                  ),
                )}
              </span>
            </div>

            <ButtonPrimary label="daftar sekarang" />
          </div>
        </>
      )}
    </div>
  );
};

export default EventDetailView;
