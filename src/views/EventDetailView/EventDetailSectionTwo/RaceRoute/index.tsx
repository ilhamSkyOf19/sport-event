import type { FC } from "react";
import type { EventRoute } from "../../../../models/eventSportDetail.model";
import useSlider from "../../../../hooks/useSlider";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatArrayWithSlash } from "../../../../utils/format";
import Label from "../../../../components/ui/texts/LabelTitleSection";
type Props = {
  route: EventRoute;
};
const RaceRoute: FC<Props> = ({ route }) => {
  const { activeIndex, handleScroll, handleScrollTracking, scrollRef } =
    useSlider();
  return (
    <div
      id="race-route"
      className="gap-space-md flex w-full flex-col items-start justify-start"
    >
      <Label label="peta lintasan" title="race route" />

      <div className="bg-surface border-outline col-span-1 grid h-165 w-full grid-rows-10 overflow-hidden rounded-md border">
        <div className="relative row-span-5 w-full overflow-hidden md:row-span-7">
          {route.image && route.image.length > 0 && (
            <>
              {route.image.length > 1 && (
                <>
                  {/* Button Navigation */}
                  <button
                    onClick={() => handleScroll("left")}
                    disabled={activeIndex === 0}
                    className="absolute top-1/2 left-2 z-10 -translate-y-1/2 disabled:hidden"
                  >
                    <ChevronLeft size={28} />
                  </button>

                  <button
                    onClick={() => handleScroll("right")}
                    disabled={activeIndex + 1 === route.image.length}
                    className="absolute top-1/2 right-2 z-10 -translate-y-1/2 disabled:hidden"
                  >
                    <ChevronRight size={28} />
                  </button>
                </>
              )}

              <div
                ref={scrollRef}
                onScroll={handleScrollTracking}
                className="scrollbar-hide flex h-full w-full snap-x snap-mandatory scrollbar-none gap-4 overflow-x-auto scroll-smooth"
              >
                {route.image.map((item, index) => (
                  <img
                    key={index}
                    src={item}
                    alt={`route`}
                    className="h-full w-full shrink-0 snap-start object-cover object-top md:object-contain"
                    loading="lazy"
                  />
                ))}
              </div>
            </>
          )}
        </div>
        <div className="bg-surface-container gap-space-xs p-space-sm row-span-3 grid grid-cols-2 md:row-span-2 md:grid-cols-4">
          <div className="col-span-1 flex flex-col items-start justify-start">
            <span className="text-gray-text text-[0.7rem] font-bold tracking-wider uppercase">
              titik start
            </span>
            <span className="text-md font-bold">{route.startPoint}</span>
          </div>
          <div className="col-span-1 flex flex-col items-start justify-start">
            <span className="text-gray-text text-[0.7rem] font-bold tracking-wider uppercase">
              finish line
            </span>
            <span className="text-md font-bold">{route.finishPoint}</span>
          </div>
          <div className="col-span-1 flex flex-col items-start justify-start">
            <span className="text-gray-text text-[0.7rem] font-bold tracking-wider uppercase">
              jarak tempuh
            </span>
            <span className="text-md font-bold">
              {formatArrayWithSlash(
                route.distances?.map((item) => `${item} KM`) ?? [],
              )}
            </span>
          </div>
          <div className="col-span-1 flex flex-col items-start justify-start">
            <span className="text-gray-text text-[0.7rem] font-bold tracking-wider uppercase">
              elevasi
            </span>
            <span className="text-md font-bold">{route.elevation}</span>
          </div>
        </div>
        <div className="bg-surface gap-space-sm p-space-sm row-span-2 flex w-full flex-col items-start justify-start md:row-span-1">
          <p className="text-gray text-md md:text-sm">{route.description}</p>
        </div>
      </div>
    </div>
  );
};

export default RaceRoute;
