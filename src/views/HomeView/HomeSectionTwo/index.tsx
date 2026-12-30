import { ArrowRight, Calendar, MapPin } from "lucide-react";
import posterEvent from "../../../assets/poster/Poster Lari Metro City Run 2026.webp";
import Label from "../../../components/ui/texts/Label";
import LabelDot from "../../../components/ui/texts/LabelDot";
import LabelIcon from "../../../components/ui/texts/LabelIcon";
import { formatCurrency } from "../../../utils/format";
import ButtonPrimary from "../../../components/ui/buttons/ButtonPrimary";
import LabelTitleSection from "../../../components/ui/texts/LabelTitleSection";
import { useNavigate } from "react-router-dom";

const HomeSectionTwo = () => {
  const navigate = useNavigate();
  return (
    <section className="bg-surface px-space-sm w-full py-12">
      <div className="section-max gap-space-md flex flex-col items-start justify-start">
        <div className="gap-space-sm flex w-full flex-col items-start justify-start md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col items-start justify-start">
            <LabelTitleSection
              label="event unggulan"
              title="running event highlight"
            />
          </div>
          <div className="gap-space-xs flex flex-row items-center justify-start">
            <span className="text-gray-text font-source-code-pro text-sm font-semibold">
              01
            </span>
            <span className="text-gray-text font-source-code-pro text-sm font-semibold">
              //
            </span>
            <span className="text-gray-text font-source-code-pro text-sm font-semibold uppercase">
              featured race
            </span>
          </div>
        </div>

        <div className="border-outline hover:border-primary flex w-full flex-col items-start justify-start overflow-hidden rounded-md border transition-all duration-200 ease-in-out lg:flex-row">
          <div className="group relative h-70 w-full overflow-hidden md:h-90 lg:h-110 lg:flex-3">
            <div className="gap-space-xs absolute top-3 left-3 z-10 flex flex-row items-center justify-start">
              <Label label="running" />
              <Label
                label="pendaftaran dibuka"
                customBg="bg-emerald-100"
                customColorText="text-emerald-600"
              />
            </div>
            <img
              src={posterEvent}
              className="h-full w-full object-cover object-left transition-transform duration-200 ease-in-out group-hover:scale-105"
              alt="pamflet event"
              loading="lazy"
            />
          </div>

          <div className="p-space-sm lg:p-space-md flex w-full flex-col items-start justify-start lg:flex-2">
            <div className="gap-space-xs pb-space-sm border-outline-dark flex w-full flex-col items-start justify-start border-b">
              <LabelDot
                customColorDot="bg-gray-text"
                customTextColor="text-gray-text"
                firstText={{ text: ["5K", "FUN", "RUN"] }}
                secondText={["10K", "competitive"]}
              />

              <h3 className="font-instrument-sans text-3xl font-extrabold uppercase">
                metro city run 2027
              </h3>

              <p className="text-gray-text text-sm">
                Ajang lari jalan raya terbesar di Kota Metro dengan rute ikonik
                melintasi pusat kota, dilengkapi chip timing resmi, jersey
                eksklusif, dan medali finisher.
              </p>
            </div>

            <div className="gap-space-sm border-outline py-space-sm flex w-full flex-col items-start justify-start border-b md:flex-row md:justify-between">
              <div className="flex-1">
                <LabelIcon
                  icon={Calendar}
                  text={{ value: "24 Mei 2027", label: "TANGGAL", bold: true }}
                />
              </div>
              <div className="flex-1">
                <LabelIcon
                  icon={MapPin}
                  text={{
                    value: "Lapangan Samber, Metro",
                    label: "LOKASI",
                    bold: true,
                  }}
                />
              </div>
            </div>

            <div className="py-space-sm gap-space-xs flex w-full flex-col items-start justify-start md:flex-row md:justify-between">
              <div className="flex flex-col items-start justify-start">
                <span className="text-gray-text text-xs font-semibold uppercase">
                  mulai dari
                </span>
                <span className="font-instrument-sans text-2xl font-extrabold uppercase">
                  {formatCurrency(150000)}
                </span>
              </div>

              <ButtonPrimary
                hoverBlack
                label="lihat detail event"
                icon={ArrowRight}
                callBack={() => navigate("/event/2")}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSectionTwo;
