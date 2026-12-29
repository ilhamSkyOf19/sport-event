import type { FC } from "react";
import RingkasanTeknis from "./RingkasanTeknis";
import type { EventSportDetail } from "../../../models/eventSportDetail.model";
import RaceKategory from "./RaceKategory";
import LabelStatusEvent from "../../../components/ui/texts/LabelStatusEvent";
import useEventDetailSectionTwo from "./useEventDetailSectionTwo";
import ButtonPrimary from "../../../components/ui/buttons/ButtonPrimary";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "../../../utils/cn";
import { formatCurrency, formatDateIndonesia } from "../../../utils/format";
import Fasilitas from "./Fasilitas";
import RaceRoute from "./RaceRoute";
import Timeline from "./Timeline";
import DaftarPeserta from "./DaftarPeserta";

type Props = {
  eventDetail: EventSportDetail;
};
const EventDetailSectionTwo: FC<Props> = ({ eventDetail }) => {
  const { handleSetRaceChoose, raceChoose, handleToRaceCategory } =
    useEventDetailSectionTwo({
      eventDetail,
    });

  return (
    <section className="bg-surface relative w-full py-12">
      <div className="section-max px-space-sm gap-space-md flex flex-col items-start justify-start lg:flex-row lg:items-stretch">
        <div className="gap-space-md flex w-full flex-col items-start justify-start lg:flex-2">
          <RingkasanTeknis
            organizer={eventDetail.organizer}
            date={eventDetail.date}
            time={eventDetail.time}
            startPoint={eventDetail.startPoint}
            quota={eventDetail.participantQuota}
            prices={eventDetail.raceCategories.map((item) => item.price)}
            teamSizes={eventDetail.raceCategories
              .map((item) => item.teamSize)
              .filter((value): value is number => value !== undefined)}
            distance={eventDetail.raceCategories
              .map((item) => item.distance)
              .filter((value): value is number => value !== undefined)}
            discipline={eventDetail.raceCategories
              .map((item) => item.discipline)
              .filter(
                (value): value is "single" | "double" | "mixed" =>
                  value !== undefined,
              )}
            nameCategory={eventDetail.raceCategories.map((item) => item.name)}
            registrationDeadline={eventDetail.registrationDeadline}
          />

          <RaceKategory
            raceCategori={eventDetail.raceCategories}
            raceChoose={raceChoose}
            handleSetRaceChoose={handleSetRaceChoose}
          />

          <Fasilitas
            raceKits={eventDetail.raceKits}
            benefits={eventDetail.facilities}
          />

          {eventDetail.route && <RaceRoute route={eventDetail.route} />}

          <Timeline timeline={eventDetail.timeline} />

          <DaftarPeserta
            participants={eventDetail.participants}
            registeredCount={eventDetail.registeredCount}
            categories={eventDetail.raceCategories.map((item) => ({
              label: item.name,
              value: item.id,
            }))}
          />
        </div>
        {/* sticky */}
        <div
          className={cn(
            "p-space-sm gap-space-sm top-26 h-110 w-full flex-1 flex-col rounded-md border-2 lg:sticky lg:flex",
            raceChoose
              ? "items-start justify-start"
              : "items-center justify-center",
          )}
        >
          {raceChoose ? (
            <>
              <div className="flex w-full flex-row items-center justify-between">
                <LabelStatusEvent status={raceChoose?.status} />

                <p className="font-source-code-pro text-primary text-sm font-semibold tracking-wider uppercase">
                  {raceChoose.remainingQuota} slot tersisa
                </p>
              </div>

              <div className="py-space-sm border-outline flex w-full flex-col items-start justify-start gap-1 border-t border-b">
                <span className="text-gray-text text-xs font-bold tracking-wider uppercase">
                  event terpilih
                </span>
                <span className="font-instrument-sans text-xl font-extrabold uppercase">
                  {raceChoose.name}
                </span>
              </div>

              <div className="pb-space-sm border-outline gap-space-xs flex w-full flex-col items-start justify-start border-b">
                <div className="flex w-full flex-row items-center justify-between">
                  <span className="text-gray-text text-sm capitalize">
                    biaya pendaftaran
                  </span>
                  <span className="text-lg font-extrabold">
                    {formatCurrency(raceChoose.price)}
                  </span>
                </div>
                <div className="flex w-full flex-row items-center justify-between">
                  <span className="text-gray-text text-sm capitalize">
                    deadline
                  </span>
                  <span className="text-sm font-bold">
                    {formatDateIndonesia(eventDetail.registrationDeadline)}
                  </span>
                </div>
                <div className="flex w-full flex-row items-center justify-between">
                  <span className="text-gray-text text-sm capitalize">
                    Lokasi
                  </span>
                  <span className="text-sm font-bold">
                    {eventDetail.startPoint}
                  </span>
                </div>
              </div>

              <ButtonPrimary
                disabled={raceChoose.status === 5}
                classWidth="w-full"
                label="daftar sekarang"
                callBack={() => {}}
                icon={ArrowRight}
                hoverBlack
              />

              <span className="text-gray-text text-center text-xs">
                {raceChoose.distance &&
                  `Termasuk Jersey Resmi, Nomor BIB, dan Medali
                Finisher.`}
                {raceChoose.distance && `Termasuk Nomor BIB dan Medali`}
                {raceChoose.teamSize && `Termasuk Nomor BIB dan Medali`}
              </span>
            </>
          ) : (
            <div className="flex w-full flex-col items-center justify-center">
              <ButtonPrimary
                label="pilih kategori"
                icon={ArrowLeft}
                reverseIcon
                hoverBlack
                callBack={() => handleToRaceCategory()}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default EventDetailSectionTwo;
