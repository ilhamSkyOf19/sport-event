import LabelTitleSection from "../../../components/ui/texts/LabelTitleSection";
import posterLari from "../../../assets/images/poster lari.webp";
import posterSepedaModel1 from "../../../assets/images/poster sepeda model 1.webp";
import posterSepedaModel2 from "../../../assets/images/poster sepeda model 2.webp";
import Label from "../../../components/ui/texts/Label";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  PhoneIcon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "../../../utils/cn";
import ButtonPrimary from "../../../components/ui/buttons/ButtonPrimary";
import { useNavigate } from "react-router-dom";

const data: {
  icon: LucideIcon;
  label: string;
  value: string;
  bold?: boolean;
}[] = [
  {
    icon: MapPin,
    label: "alamat kantor",
    value:
      "Jl. Jendral Sudirman No.112, Metro, Kec. Metro Pusat, Kota Metro, Lampung 34112",
  },
  {
    icon: Clock,
    label: "jam layanan",
    value: "Senin - Jumat | 08.00 - 16.00 WIB",
  },
  {
    icon: Mail,
    label: "email resmi",
    value: "event.dispora.coba@gmail.com",
  },
  {
    icon: PhoneIcon,
    label: "telepon sekretariat",
    value: "(0725) 41234",
    bold: true,
  },
];

const TentangKamiSectionFour = () => {
  const navigate = useNavigate();
  return (
    <section className="bg-surface border-outline px-space-sm w-full border-t py-12">
      <div className="section-max gap-space-md flex flex-col items-start justify-start lg:flex-row">
        <div className="gap-space-sm flex w-full flex-col items-start justify-start lg:flex-3">
          <LabelTitleSection
            label="komunitas & aksi"
            title="momen olahraga kota metro"
          />

          <div className="gap-space-sm grid w-full grid-cols-1 md:grid-cols-2">
            <div className="border-outline group col-span-1 h-70 overflow-hidden rounded-md border md:col-span-2 md:h-90">
              <img
                src={posterLari}
                alt="poster lari"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-200 ease-in-out group-hover:scale-105"
              />
            </div>
            <div className="border-outline group col-span-1 h-70 overflow-hidden rounded-md border md:h-60">
              <img
                src={posterSepedaModel1}
                alt="poster lari"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-200 ease-in-out group-hover:scale-105"
              />
            </div>
            <div className="border-outline group col-span-1 h-70 overflow-hidden rounded-md border md:h-60">
              <img
                src={posterSepedaModel2}
                alt="poster lari"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-200 ease-in-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-start justify-start lg:flex-2">
          <div className="bg-surface-container p-space-sm border-outline w-full rounded-md border">
            <div className="pb-space-sm border-outline gap-space-xs flex w-full flex-col items-start justify-start border-b">
              <Label label="sekretariat resmi" />

              <span className="font-instrument-sans text-2xl font-extrabold uppercase">
                dispora kota metro
              </span>
            </div>

            <div className="gap-space-sm py-space-sm flex w-full flex-col items-start justify-start">
              {data.map((item, index) => (
                <div
                  key={index}
                  className="gap-space-xs flex w-full flex-row items-start justify-start"
                >
                  <item.icon
                    size={18}
                    className="text-primary shrink-0 stroke-3"
                  />
                  <div className="flex flex-col items-start justify-start">
                    <span className="text-gray-text text-xs font-bold uppercase">
                      {item.label}
                    </span>
                    <span
                      className={cn(
                        "text-sm",
                        item.bold && "font-source-code-pro font-semibold",
                      )}
                    >
                      {item.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <ButtonPrimary
              label="jelajahi event aktif"
              icon={ArrowRight}
              classWidth="w-full"
              callBack={() => navigate("/event")}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TentangKamiSectionFour;
