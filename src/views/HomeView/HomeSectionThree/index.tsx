import CardEventSport from "../../../components/cards/CardEventSport";
import SearchInput from "../../../components/input/SearchInput";
import SelectButtonInput from "../../../components/input/SelectButtonInput";
import SelectInput from "../../../components/input/SelectInput";
import Label from "../../../components/ui/texts/Label";
import { cabor, statusEvent } from "../../../utils/constant";
import useHomeSectionThree from "./useHomeSectionThree";

const HomeSectionThree = () => {
  const {
    handleResetSearch,
    handleSetSearch,
    search,
    eventValue,
    handleSetValueEvent,
    handleSetValueStatusEvent,
    statusEventValue,
    events,
  } = useHomeSectionThree();

  return (
    <section className="bg-surface-container px-space-sm border-outline w-full border-t py-12">
      <div className="section-max gap-space-sm flex flex-col items-center justify-start">
        <div className="gap-space-xs flex w-full flex-col items-start justify-start">
          <Label label="event olahraga" />
          <div className="gap-space-sm flex w-full flex-col items-start justify-start lg:flex-row lg:justify-between">
            <h1 className="font-instrument-sans text-2xl font-extrabold uppercase lg:text-4xl">
              temukan tantangan berikutnya!
            </h1>

            <div className="gap-space-xs flex w-full flex-col items-start justify-start md:flex-row lg:w-auto">
              <SearchInput
                handleReset={handleResetSearch}
                handleSetSearch={handleSetSearch}
                search={search}
                placeholder="Cari nama event..."
                customWidth="w-full md:w-70"
              />

              <SelectInput
                customWidth="w-full md:w-auto"
                handleSelect={handleSetValueStatusEvent}
                select={statusEventValue}
                data={statusEvent}
              />
            </div>
          </div>
        </div>

        <SelectButtonInput
          handleSelect={handleSetValueEvent}
          select={eventValue}
          data={cabor.map((item) => ({
            label: item.label,
            value: item.id,
          }))}
        />

        <div className="gap-space-sm mt-space-sm grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {events.map((item, index) => (
            <CardEventSport key={index} event={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeSectionThree;
