import type { FC } from "react";
import type { EventParticipant } from "../../../../models/eventSportDetail.model";
import Label from "../../../../components/ui/texts/LabelTitleSection";
import { formatNumber } from "../../../../utils/format";
import SearchInput from "../../../../components/input/SearchInput";
import useDaftarPeserta from "./useDaftarPeserta";
import SelectInput from "../../../../components/input/SelectInput";
import { cn } from "../../../../utils/cn";

type Props = {
  participants: EventParticipant[];
  registeredCount: number;
  categories: { value: string; label: string }[];
};
const DaftarPeserta: FC<Props> = ({
  participants,
  registeredCount,
  categories,
}) => {
  const {
    handleResetSearch,
    handleSetSearch,
    search,
    raceCategory,
    setRaceCategory,
    handleNext,
    handlePrev,
    lastPage,
    page,
    paginatedParticipants,
    endData,
    startData,
  } = useDaftarPeserta({ participants });

  return (
    <div
      id="daftar-peserta\"
      className="gap-space-sm flex w-full flex-col items-start justify-start"
    >
      <div className="gap-space-sm md:items-xs flex w-full flex-col items-start justify-between md:flex-row">
        <div className="w-full md:w-auto">
          <Label label="verifikasi resmi" title="daftar peserta" />
        </div>

        <div className="py-space-xs px-space-sm bg-surface-container border-outline font-source-code-pro gap-space-xs flex w-full flex-row items-center justify-start rounded-md border text-sm font-semibold md:w-auto">
          <span>Total Terdaftar:</span>
          <span>{formatNumber(registeredCount)}</span>
        </div>
      </div>

      <div className="gap-space-xs md:items-xs flex w-full flex-col items-start justify-between md:flex-row">
        <SearchInput
          handleReset={handleResetSearch}
          handleSetSearch={handleSetSearch}
          search={search}
          placeholder="Cari nama peserta atau nomor BIB..."
          customWidth="w-full md:flex-2 lg:flex-3"
        />

        <SelectInput
          data={[
            ...(categories.length > 1
              ? [{ value: "all", label: "Semua Kategori" }]
              : []),
            ...categories,
          ]}
          handleSelect={setRaceCategory}
          select={raceCategory}
          customWidth="w-full md:flex-1"
        />
      </div>

      <div className="border-outline w-full overflow-x-auto rounded-lg border">
        <table className="w-full min-w-120 text-left">
          <thead className="bg-surface-container border-outline border-b text-xs uppercase">
            <tr>
              <th className="px-4 py-3">
                No. <br className="md:hidden" /> Peserta
              </th>
              <th className="px-4 py-3">
                Nama <br className="md:hidden" /> Peserta
              </th>
              <th className="px-4 py-3">
                Kategori <br className="md:hidden" /> Lomba
              </th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {paginatedParticipants.length > 0 ? (
              paginatedParticipants.map((item, index) => {
                const category = categories.find(
                  (c) => c.value === item.categoryId,
                );
                return (
                  <tr
                    key={index}
                    className={cn(
                      paginatedParticipants.length !== index + 1 &&
                        "border-outline border-b",
                    )}
                  >
                    <td className="font-source-code-pro max-w-26 px-4 py-3 text-sm font-semibold wrap-break-word whitespace-normal md:max-w-32">
                      {item.bib}
                    </td>
                    <td className="max-w-26 px-4 py-3 text-sm font-medium wrap-break-word whitespace-normal md:max-w-32">
                      {item.name}
                    </td>
                    <td className="text-gray-text max-w-26 px-4 py-3 text-sm font-medium wrap-break-word whitespace-normal md:max-w-32">
                      {category?.label ?? "-"}
                    </td>
                    <td className="max-w-32 px-4 py-3 text-sm font-medium wrap-break-word whitespace-normal md:max-w-38">
                      <span className="px-space-sm rounded-xs bg-emerald-100 py-1 text-xs font-bold text-emerald-700 uppercase">
                        tersedia
                      </span>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={4}>
                  <div className="flex h-30 w-full items-center justify-center">
                    <span className="text-md text-center font-bold">
                      Belum ada Peserta
                    </span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {paginatedParticipants.length > 1 && (
        <div className="gap-space-xs flex w-full flex-row items-center justify-between">
          <div className="flex-1">
            <span className="text-gray-text text-sm">
              Menampilkan {startData} - {endData} dari {participants.length}
            </span>
          </div>

          {participants.length > 5 && (
            <div className="gap-space-xs flex flex-1 flex-row items-end justify-center">
              <button
                type="button"
                disabled={page === 1}
                className={cn(
                  "bg-surface border-outline rounded-sm border px-3 py-1 text-[0.625rem] font-bold tracking-wider uppercase",
                  page === 1 ? "opacity-50" : "hover:border-primary",
                )}
                onClick={() => handlePrev()}
              >
                sebelumnya
              </button>

              <button
                type="button"
                disabled={page === lastPage}
                className={cn(
                  "bg-surface border-outline rounded-sm border px-3 py-1 text-[0.625rem] font-bold tracking-wider uppercase",
                  page === lastPage ? "opacity-50" : "hover:border-primary",
                )}
                onClick={() => handleNext()}
              >
                selanjutnya
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DaftarPeserta;
