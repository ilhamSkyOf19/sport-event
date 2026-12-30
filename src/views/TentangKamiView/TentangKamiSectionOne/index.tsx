import Label from "../../../components/ui/texts/Label";
import LabelDot from "../../../components/ui/texts/LabelDot";
import stadion from "../../../assets/images/stadion.webp";
import BreadCrumbs from "../../../components/ui/BreadCrumbs";

const TentangKamiSectionOne = () => {
  return (
    <section id="home" className="bg-dark-surface pb-space-lg w-full pt-32">
      <div className="section-max lg:gap-space-lg px-space-sm gap-space-md flex flex-col items-center justify-start lg:flex-row">
        <div className="flex flex-col items-start justify-start lg:flex-1">
          <BreadCrumbs
            navigation={[
              {
                label: "Beranda",
                link: "/",
              },
              {
                label: "Tentang Kami",
                link: "/tentang-kami",
              },
            ]}
          />
          <div className="gap-space-xs mt-space-xs flex flex-col items-start justify-start md:flex-row md:items-center">
            {/* label */}
            <Label label="tentang kami" />

            <LabelDot
              firstText={{
                text: ["dispora kota metro"],
              }}
              secondText={["lampung"]}
            />
          </div>

          <h1 className="text-surface mt-space-sm font-instrument-sans text-3xl leading-10 font-extrabold uppercase lg:text-6xl lg:leading-17">
            SATU PLATFORM, <br /> BERBAGAI <br /> AJANG OLAHRAGA.
          </h1>

          <p className="text-outline my-space-sm text-md leading-6">
            Metro Sport Event merupakan platform resmi informasi dan pendaftaran
            kegiatan olahraga yang diselenggarakan oleh Dinas Kepemudaan,
            Olahraga, dan Pariwisata (Dispora) Kota Metro untuk membangun budaya
            hidup sehat dan prestasi olahraga daerah.
          </p>

          <LabelDot
            withLine
            firstText={{
              text: ["east.", "kota metro"],
            }}
            secondText={["lampung"]}
          />
        </div>

        <div className="w-full lg:flex-1">
          <div className="border-outline group h-50 w-full overflow-hidden rounded-md border md:h-100 lg:h-90">
            <img
              src={stadion}
              alt="pelari"
              className="bottom-1 h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TentangKamiSectionOne;
