import CardEventRun from "../../../components/cards/CardEventRun";
import SearchInput from "../../../components/input/SearchInput";
import SelectButtonInput from "../../../components/input/SelectButtonInput";
import SelectInput from "../../../components/input/SelectInput";
import Label from "../../../components/ui/texts/Label";
import { eventRunData } from "../../../datas/eventRun.data";

const HomeSectionThree = () => {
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
                placeholder="Cari nama event..."
                customWidth="w-full md:w-70"
              />

              <SelectInput
                customWidth="w-full md:w-auto"
                defaultValue="all"
                select={[
                  {
                    label: "Semua Status",
                    value: "all",
                  },
                  {
                    label: "Pendaftaran Dibuka",
                    value: "open",
                  },
                  {
                    label: "Segera Dibuka",
                    value: "coming",
                  },
                  {
                    label: "Pendaftaran Ditutup",
                    value: "close",
                  },
                ]}
              />
            </div>
          </div>
        </div>

        <SelectButtonInput
          select={[
            {
              label: "semua",
              value: "all",
            },
            {
              label: "running",
              value: "running",
            },
            {
              label: "cycling",
              value: "cycling",
            },
            {
              label: "football",
              value: "football",
            },
            {
              label: "badminton",
              value: "badminton",
            },
            {
              label: "volleyball",
              value: "volleyball",
            },
          ]}
        />

        <div className="gap-space-sm mt-space-sm grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {eventRunData.map((item, index) => (
            <CardEventRun key={index} event={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeSectionThree;
