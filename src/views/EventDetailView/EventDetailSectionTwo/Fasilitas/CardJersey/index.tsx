import { ChevronLeft, ChevronRight } from "lucide-react";
import type { EventRaceKit } from "../../../../../models/eventSportDetail.model";
import type { FC } from "react";
import useSlider from "../../../../../hooks/useSlider";

type Props = {
  data: EventRaceKit;
};

const CardJersey: FC<Props> = ({ data }) => {
  const { handleScroll, scrollRef, activeIndex, handleScrollTracking } =
    useSlider();

  return (
    <div className="bg-surface border-outline col-span-1 grid h-135 grid-rows-6 overflow-hidden rounded-md border">
      <div className="relative row-span-4 w-full overflow-hidden">
        {data.image && data.image.length > 0 && (
          <>
            {data.image.length > 1 && (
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
                  disabled={activeIndex + 1 === data.image.length}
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
              {data.image.map((item, index) => (
                <img
                  key={index}
                  src={item.src}
                  alt={item.src}
                  className="h-full w-full shrink-0 snap-start object-contain"
                  loading="lazy"
                />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="bg-surface-container gap-space-sm p-space-sm row-span-2 flex w-full flex-col items-start justify-start">
        <span className="font-instrument-sans text-xl font-extrabold uppercase">
          1. {data.name}
        </span>
        <span className="text-outline-dark text-sm">{data.description}</span>

        <div className="gap-space-xs flex flex-row items-center justify-start">
          <span className="text-gray-text text-xs font-bold uppercase">
            ukuran
          </span>

          <div className="gap-space-xs flex flex-row justify-items-start">
            {data.sizes?.map((item, index) => (
              <p
                key={index}
                className="border-outline bg-surface rounded-xs border px-2 py-px text-[0.625rem] font-bold tracking-wider"
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardJersey;
