import Label from "../../../components/ui/texts/Label";
import {
  Bike,
  Football,
  PersonRunning,
  TennisBall,
  Volleyball,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../../utils/cn";
import LabelCount from "../../../components/ui/texts/LabelCount";
import { formatNumber } from "../../../utils/format";
const data: {
  icon: LucideIcon;
  title: string;
  description: string;
  status: string;
}[] = [
  {
    icon: PersonRunning,
    title: "running",
    description: "5K Fun Run, 10K City Run, & Night Run.",
    status: "aktif",
  },
  {
    icon: Bike,
    title: "cycling",
    description: "Fun bike & road race lintas Kota Metro.",
    status: "tahap 2",
  },
  {
    icon: Football,
    title: "football",
    description: "Turnamen antar klub & kejuaraan pelajar.",
    status: "tahap 2",
  },
  {
    icon: TennisBall,
    title: "badminton",
    description: "Kejuaraan terbuka kategori tunggal & ganda.",
    status: "tahap 3",
  },
  {
    icon: Volleyball,
    title: "volleyball",
    description: "Kompetisi bola voli putra & putri daerah.",
    status: "tahap 3",
  },
];

const TentangKamiSectionThree = () => {
  return (
    <section className="bg-surface-container border-outline w-full border-t py-18">
      <div className="section-max gap-space-md flex flex-col items-start justify-start">
        <div className="px-space-sm gap-space-md flex flex-col items-start justify-start">
          <div className="gap-space-sm flex w-full flex-col items-start justify-start md:flex-row md:items-end md:justify-between">
            <div className="gap-space-xs flex flex-col items-start justify-start md:flex-1">
              <Label label="pengembangan platform" />
              <h2 className="font-instrument-sans text-3xl font-extrabold uppercase">
                cakupan cabang olahraga
              </h2>
            </div>

            <div className="w-full md:flex-1">
              <p className="text-gray-text text-sm leading-6 font-medium">
                Tahap awal difokuskan pada Running Event, dengan arsitektur
                platform yang siap menampung berbagai cabang olahraga lainnya.
              </p>
            </div>
          </div>

          <div className="gap-space-sm grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
            {data.map((item, index) => (
              <div
                key={index}
                className={cn(
                  "gap-space-sm border-primary p-space-sm bg-surface col-span-1 flex flex-col items-start justify-start rounded-lg",
                  item.status !== "aktif" ? "border grayscale" : "border-2",
                )}
              >
                <div className="flex w-full flex-row items-center justify-between">
                  <item.icon className="text-primary stroke-3" size={30} />

                  <p className="rounded-sm border border-emerald-600 bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-600 uppercase">
                    {item.status}
                  </p>
                </div>

                <div className="flex w-full flex-col items-start justify-start">
                  <span className="font-instrument-sans text-lg font-bold uppercase">
                    {item.title}
                  </span>
                  <span className="text-gray-text text-xs font-medium">
                    {item.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-dark-surface py-space-md px-space-sm gap-space-md grid w-full grid-cols-2 lg:grid-cols-4">
          <LabelCount label="total event" value={`${formatNumber(18)}+`} />
          <LabelCount label="total peserta" value={`${formatNumber(12450)}+`} />
          <LabelCount label="cabang olahraga" value={formatNumber(6)} />
          <LabelCount label="total penyelenggara" value={formatNumber(24)} />
        </div>
      </div>
    </section>
  );
};

export default TentangKamiSectionThree;
