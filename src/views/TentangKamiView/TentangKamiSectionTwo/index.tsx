import {
  MonitorSmartphone,
  PersonRunning,
  UserRoundGroup,
  type LucideIcon,
} from "lucide-react";
import LabelTitleSection from "../../../components/ui/texts/LabelTitleSection";

const data: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: MonitorSmartphone,
    title: "digitalisasi layanan event",
    description:
      "Menghadirkan sistem pendaftaran online, pemilihan race kit, serta verifikasi peserta yang cepat dan transparan tanpa antrean manual.",
  },
  {
    icon: PersonRunning,
    title: "standar kompetisi profesional",
    description:
      "Menerapkan standar penyelenggaraan event lari profesional mulai dari rute terukur, chip timing resmi, pos hidrasi, hingga pengamanan lintasan.",
  },
  {
    icon: UserRoundGroup,
    title: "penggerak komunitas & sport tourism",
    description:
      "Mendorong partisipasi komunitas olahraga lokal sekaligus memperkenalkan ikon dan ruang publik Kota Metro kepada peserta dari luar daerah.",
  },
];

const TentangKamiSectionTwo = () => {
  return (
    <section className="bg-surface px-space-sm w-full py-18">
      <div className="section-max gap-space-md flex flex-col items-start justify-start lg:flex-row">
        <div className="gap-space-sm flex w-full flex-col items-start justify-start">
          <LabelTitleSection
            label="visi penyelenggaraan"
            title="ekosistem olahraga modern & inklusif"
          />

          <p className="text-gray-text text-md">
            Menjadikan Kota Metro sebagai pusat kegiatan olahraga masyarakat dan
            kompetisi prestasi yang modern, transparan, serta mudah diakses oleh
            seluruh lapisan masyarakat di Provinsi Lampung.
          </p>
        </div>
        <div className="gap-space-sm flex w-full flex-col items-start justify-start">
          {data.map((item, index) => (
            <div
              key={index}
              className="gap-space-sm border-outline bg-surface-container p-space-sm flex w-full flex-row items-start justify-start rounded-md border"
            >
              <div className="bg-dark-surface flex h-13 w-13 shrink-0 items-center justify-center rounded-md">
                <item.icon className="text-primary stroke-3" />
              </div>

              <div className="gap-space-xs flex flex-col items-start justify-start">
                <span className="font-instrument-sans text-lg font-extrabold uppercase">
                  {index + 1}. {item.title}
                </span>
                <span className="text-gray-text text-sm leading-6 font-medium">
                  {item.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      ;
    </section>
  );
};

export default TentangKamiSectionTwo;
