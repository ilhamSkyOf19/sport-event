import { type FC } from "react";
import SearchInput from "../../../components/input/SearchInput";
import { formatNumber } from "../../../utils/format";
import { cn } from "../../../utils/cn";
import useEventSectionTwo from "./useEventSectionTwo";
import SelectInput from "../../../components/input/SelectInput";
import SelectButtonInput from "../../../components/input/SelectButtonInput";
import ButtonPrimary from "../../../components/ui/buttons/ButtonPrimary";
import { type CaborForComponent } from "../../../models/cabor.model";
import { jarakLomba, statusEvent } from "../../../utils/constant";
import CardEventSport from "../../../components/cards/CardEventSport";

const EventSectionTwo = () => {
  const {
    caborParams,
    handleCaborParams,
    handleResetSearch,
    handleSetSearch,
    search,
    handleSetJarakLombaParams,
    jarakLombaParams,
    handleSetStatusEventParams,
    statusEventParams,
    events,
    handleResetParams,
    caborWithCount,
    pastEvents,
  } = useEventSectionTwo();
  return (
    <section
      id="home"
      className="bg-surface-container pb-space-md border-outline-dark w-full border-t"
    >
      <div className="pt-space-md section-max gap-space-sm px-space-sm flex w-full flex-col items-start justify-start">
        <div className="lg:gap-space-md flex w-full flex-col items-start justify-start lg:flex-row lg:items-stretch">
          <div className="w-full lg:sticky lg:top-28 lg:h-[80vh] lg:flex-1">
            {/* Background sekaligus area scroll */}
            <div className="bg-surface border-outline p-space-sm flex h-full w-full scrollbar-thin flex-col items-start justify-start overflow-y-auto rounded-md border shadow-xs">
              <div className="pb-space-sm border-outline gap-space-xs flex w-full flex-col items-start justify-start border-b">
                <LabelComponent label="cari event" />

                <SearchInput
                  placeholder="Nama event atau lokasi..."
                  customBg="bg-surface-container"
                  handleReset={handleResetSearch}
                  handleSetSearch={handleSetSearch}
                  search={search}
                />
              </div>

              <div className="py-space-sm border-outline gap-space-xs flex w-full flex-col items-start justify-start border-b">
                <LabelComponent label="kategori cabor" />

                <div className="gap-space-xs flex w-full flex-col items-start justify-start">
                  {caborWithCount.map((item) => {
                    const isActive = caborParams === item.id;
                    return (
                      <ButtonCategory
                        key={item.id}
                        content={item}
                        isActive={isActive}
                        handleIsActive={handleCaborParams}
                      />
                    );
                  })}
                </div>
              </div>
              <div className="gap-space-xs py-space-sm border-outline flex w-full flex-col items-start justify-start border-b">
                <LabelComponent label="status event" />

                <SelectInput
                  handleSelect={handleSetStatusEventParams}
                  select={statusEventParams}
                  data={statusEvent}
                />
              </div>

              {caborParams === 2 && (
                <div className="gap-space-xs py-space-sm flex w-full flex-col items-start justify-start">
                  <LabelComponent label="jarak lomba" />

                  <SelectButtonInput
                    typeFontCase="capitalize"
                    typeFontFamily="font-source-code-pro"
                    handleSelect={handleSetJarakLombaParams}
                    select={jarakLombaParams}
                    data={jarakLomba}
                  />
                </div>
              )}

              <ButtonPrimary
                customOutlineColor="border-dark-surface"
                hoverBlack
                classTextColor="text-dark-surface"
                label="reset filter"
                outlineStyle
                classWidth="w-full"
                callBack={() => handleResetParams()}
              />
            </div>
          </div>
          <div className="mt-space-md gap-space-md flex w-full flex-col items-start justify-start lg:mt-0 lg:flex-3">
            <div className="bg-surface p-space-sm border-outline gap-space-xs flex w-full flex-col items-start justify-between rounded-md border shadow-xs md:flex-row md:items-center">
              <p>
                Menampilkan{" "}
                <span className="mx-space-xs font-source-code-pro font-bold">
                  {formatNumber(7)}
                </span>{" "}
                event
              </p>

              <div className="gap-space-xs flex flex-row items-center justify-start">
                <span className="text-gray-text text-sm font-bold uppercase">
                  urutan:
                </span>
                <span className="text-gray-text text-sm font-bold uppercase">
                  terbaru
                </span>
              </div>
            </div>

            <div className="gap-space-xs flex w-full flex-col items-start justify-start">
              <div className="gap-space-xs flex w-full flex-row items-center justify-between">
                <div className="gap-space-xs flex flex-row items-center justify-start">
                  <div className="bg-primary h-3 w-3 shrink-0 rounded-full" />

                  <span className="font-instrument-sans text-2xl font-extrabold uppercase">
                    event Tersedia & Akan Datang
                  </span>
                </div>

                <p className="text-gray-text font-source-code-pro text-md font-semibold">
                  {formatNumber(4)} Event
                </p>
              </div>

              <div className="gap-space-sm mt-space-sm grid w-full grid-cols-1 md:grid-cols-2">
                {events.map((item, index) => (
                  <CardEventSport key={index} event={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

type LabelProps = {
  label: string;
};
const LabelComponent: FC<LabelProps> = ({ label }) => {
  return <span className="text-xs font-bold uppercase">{label}</span>;
};

type ButtonCategoryProps = {
  content: CaborForComponent;
  isActive?: boolean;
  handleIsActive: (value: number) => void;
};
const ButtonCategory: FC<ButtonCategoryProps> = ({
  content: { count, icon: Icon, id, label },
  handleIsActive,
  isActive,
}) => {
  return (
    <button
      disabled={isActive}
      onClick={() => handleIsActive(id)}
      type="button"
      className={cn(
        "gap-space-xs px-space-xs border-outline hover:bg-dark-surface group hover:border-primary flex h-9 w-full flex-row items-center justify-between rounded-md border transition-all duration-200 ease-in-out",
        isActive ? "bg-dark-surface" : "active:border-primary",
      )}
    >
      <div className="gap-space-xs flex flex-row items-center justify-start">
        <Icon
          size={18}
          className={cn(isActive ? "text-surface" : "text-primary")}
        />

        <span
          className={cn(
            "text-xs font-bold capitalize",
            isActive && "text-surface",
          )}
        >
          {label}
        </span>
      </div>

      <span
        className={cn(
          "font-source-code-pro text-xs",
          isActive ? "text-surface" : "text-gray-text",
        )}
      >
        {formatNumber(count)}
      </span>
    </button>
  );
};
export default EventSectionTwo;
