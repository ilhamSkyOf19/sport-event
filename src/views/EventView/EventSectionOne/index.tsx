import Label from "../../../components/ui/texts/Label";
import BreadCrumbs from "../../../components/ui/BreadCrumbs";
import { formatNumberPadStart } from "../../../utils/format";
import { eventSportData } from "../../../datas/eventSport.data";

const EventSectionOne = () => {
  const eventTersedia = eventSportData.reduce(
    (count, item) => count + Number(item.status >= 2 && item.status <= 4),
    0,
  );

  const eventSelesai = eventSportData.reduce(
    (count, item) => count + Number(item.status === 5),
    0,
  );
  return (
    <section id="home" className="bg-dark-surface pb-space-md w-full pt-32">
      <div className="section-max gap-space-sm px-space-sm flex w-full flex-col items-start justify-start lg:flex-row lg:items-end lg:justify-end">
        <div className="flex flex-col items-start justify-start lg:flex-3">
          <div className="gap-space-xs flex flex-col items-start justify-start">
            <BreadCrumbs
              navigation={[
                {
                  label: "Beranda",
                  link: "/",
                },
                {
                  label: "Daftar Event",
                  link: "/event",
                },
              ]}
            />
            {/* label */}
            <Label label="katalog event resmi" />
          </div>

          <h1 className="text-surface mt-space-sm font-instrument-sans text-3xl leading-10 font-extrabold uppercase lg:text-5xl lg:leading-17">
            daftar event olahraga
          </h1>

          <p className="text-outline text-md leading-6">
            Jelajahi seluruh agenda event olahraga Dispora Kota Metro, mulai
            dari pendaftaran yang sedang dibuka hingga arsip kegiatan yang telah
            terlaksana.
          </p>
        </div>

        <div className="gap-space-xs flex w-full flex-row items-center justify-start lg:mt-0 lg:flex-2 lg:justify-end">
          <div className="px-space-sm py-space-xs border-outline-dark bg-secondary-dark flex flex-col items-start justify-start rounded-sm border">
            <span className="text-primary font-source-code-pro text-2xl font-bold">
              {formatNumberPadStart(eventTersedia)}
            </span>
            <span className="text-outline text-[0.7rem] font-bold uppercase">
              event tersedia
            </span>
          </div>
          <div className="px-space-sm py-space-xs border-outline-dark bg-secondary-dark flex flex-col items-start justify-start rounded-sm border">
            <span className="text-surface font-source-code-pro text-2xl font-bold">
              {formatNumberPadStart(eventSelesai)}
            </span>
            <span className="text-outline text-[0.7rem] font-bold uppercase">
              event selesai
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventSectionOne;
