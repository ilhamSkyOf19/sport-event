import { ArrowRight } from "lucide-react";
import Label from "../../../components/ui/texts/Label";
import ButtonPrimary from "../../../components/ui/buttons/ButtonPrimary";
import LabelDot from "../../../components/ui/texts/LabelDot";
import modelOne from "../../../assets/models/model-1.webp";
import { Fragment } from "react/jsx-runtime";
import { useNavigate } from "react-router-dom";

// data running teks
const dataRunningText: string[] = [
  "5K FUN RUN & 10K COMPETITIVE",
  "METRO NIGHT RUN 2027 — SEGERA DIBUKA",
  "DISPORA KOTA METRO — LAMPUNG",
  "METRO CITY RUN 2027 — PENDAFTARAN DIBUKA",
];

const HomeSectionOne = () => {
  const tanggal = new Date();

  const hari = tanggal.getDate();
  const bulan = tanggal.toLocaleDateString("id-ID", {
    month: "long",
  });
  const tahun = tanggal.getFullYear();

  const navigate = useNavigate();

  return (
    <section id="home" className="bg-dark-surface w-full pt-32">
      <div className="section-max gap-space-lg flex flex-col items-center justify-between">
        <div className="lg:gap-space-lg px-space-sm flex flex-col items-center justify-start lg:flex-row">
          <div className="flex flex-col items-start justify-start lg:flex-3">
            <div className="gap-space-xs flex flex-col items-start justify-start lg:flex-row lg:items-center">
              {/* label */}
              <Label label="running event" />

              <LabelDot
                firstText={{
                  text: ["sport event platform"],
                }}
                secondText={["dispora kota metro"]}
              />
            </div>

            <h1 className="text-surface mt-space-sm font-instrument-sans text-3xl leading-10 font-extrabold uppercase lg:text-6xl lg:leading-17">
              <span className="text-outline hidden lg:inline">
                {tahun} // metro <br />
              </span>{" "}
              GERAK BERSAMA, <br /> RAIH PRESTASI!
            </h1>

            <p className="text-outline mt-space-sm text-md leading-6">
              Platform resmi informasi dan pendaftaran event olahraga Dinas
              Kepemudaan, Olahraga, dan Pariwisata (Dispora) Kota Metro. Temukan
              tantangan lari dan berbagai kompetisi olahraga bergengsi di
              Lampung.
            </p>

            <div className="gap-space-xs my-space-md flex flex-col flex-wrap items-start justify-start md:flex-row md:items-center">
              <ButtonPrimary
                label="jelajahi event"
                icon={ArrowRight}
                callBack={() => navigate("/event")}
              />
              <ButtonPrimary
                label="tentang kami"
                outlineStyle
                callBack={() => navigate("/tentang-kami")}
              />
            </div>

            <LabelDot
              withLine
              firstText={{
                withSlash: true,
                text: ["5K", "7.5K", "10K"],
              }}
              secondText={["kota metro"]}
            />
          </div>

          <div className="mt-space-md w-full lg:mt-0 lg:flex-2">
            <div className="bg-secondary-dark border-outline-dark flex h-110 w-full flex-col items-start justify-start overflow-hidden rounded-md border md:h-200 lg:h-140">
              <div className="group w-full flex-5 overflow-hidden lg:flex-7">
                <img
                  src={modelOne}
                  alt="pelari"
                  className="bottom-1 h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="bg-dark-surface border-outline-dark px-space-sm flex w-full flex-1 flex-row items-center justify-between border-t">
                <div className="flex flex-2 flex-col items-start justify-start">
                  <span className="text-outline text-xs font-bold uppercase">
                    season {tahun}
                  </span>
                  <span className="text-surface text-md font-bold uppercase">
                    metro city run
                  </span>
                </div>

                <div className="flex flex-1 flex-row items-center justify-end">
                  <div className="gap-space-xs flex flex-row items-center justify-start">
                    <span className="text-surface text-xs font-bold uppercase">
                      {hari}
                    </span>
                    <span className="text-surface text-xs font-bold uppercase">
                      {bulan}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary py-space-xs flex h-10 w-full items-center justify-center overflow-hidden">
          <div className="animate-marquee flex items-center">
            {Array.from({ length: 2 }).map((_, group) => (
              <div
                key={group}
                className="marquee-group gap-space-md pr-space-md flex shrink-0 items-center"
              >
                {dataRunningText.map((item, index) => (
                  <Fragment key={index}>
                    <p className="text-surface shrink-0 text-xs font-bold tracking-wide">
                      {item}
                    </p>

                    <div className="bg-surface h-1.5 w-1.5 shrink-0 rounded-full" />
                  </Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSectionOne;
