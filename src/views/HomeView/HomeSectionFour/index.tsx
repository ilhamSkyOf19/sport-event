import { BadgeCheck, Zap } from "lucide-react";
import sportActivity from "../../../assets/images/sport-activity.webp";
import type { FC } from "react";
import { formatNumber } from "../../../utils/format";

const HomeSectionFour = () => {
  return (
    <section className="bg-surface border-outline w-full border-t pt-12">
      <div className="section-max gap-space-md flex flex-col items-start justify-start">
        <div className="px-space-sm gap-space-sm lg:gap-space-md flex w-full flex-col items-center justify-start lg:flex-row">
          <div className="border-outline group h-60 w-full overflow-hidden rounded-sm border md:h-120 lg:h-110">
            <img
              src={sportActivity}
              alt="aktivitas olahraga"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-200 ease-in-out group-hover:scale-102"
            />
          </div>

          <div className="gap-space-sm flex w-full flex-col items-start justify-start">
            <div className="gap-space-xs flex flex-col items-start justify-start">
              <span className="text-primary text-xs font-bold tracking-wider uppercase">
                tentang platform
              </span>

              <h2 className="font-instrument-sans text-2xl font-extrabold lg:text-4xl">
                SATU PLATFORM, BERBAGAI AJANG OLAHRAGA.
              </h2>
            </div>

            <div className="pb-space-sm border-outline w-full border-b">
              <p className="text-gray-text text-sm leading-6 font-medium">
                Metro Sport Event merupakan platform informasi dan pendaftaran
                kegiatan olahraga yang diselenggarakan oleh Dispora Kota Metro.
                Platform ini hadir untuk mempermudah masyarakat dalam menemukan
                event, mengikuti kompetisi, dan berpartisipasi dalam membangun
                budaya hidup sehat melalui olahraga.
              </p>
            </div>

            <div className="grid w-full grid-cols-2">
              <div className="gap-space-xs col-span-1 flex flex-row items-center justify-start">
                <BadgeCheck size={18} className="text-primary stroke-3" />

                <span className="text-md font-bold">Dispora Metro</span>
              </div>
              <div className="gap-space-xs col-span-1 flex flex-row items-center justify-start">
                <Zap size={18} className="text-primary stroke-3" />

                <span className="text-md font-bold">Registrasi Cepat</span>
              </div>
            </div>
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

type PropsLabelCount = {
  value: string;
  label: string;
};
const LabelCount: FC<PropsLabelCount> = ({ label, value }) => {
  return (
    <div className="text-surface border-primary pl-space-sm col-span-1 flex flex-col items-start justify-center border-l-3">
      <span className="font-instrument-sans text-3xl font-extrabold tracking-wider lg:text-5xl">
        {value}
      </span>
      <span className="text-outline text-xs font-bold uppercase">{label}</span>
    </div>
  );
};

export default HomeSectionFour;
