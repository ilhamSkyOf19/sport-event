import { useMemo } from "react";
import useQueryParams from "../../../../hooks/useQeryParams.hook";
import useQueryParamsSearch from "../../../../hooks/useQueryParamsSearch.hook";
import type { EventParticipant } from "../../../../models/eventSportDetail.model";

const TAKE = 5;

const useDaftarPeserta = (params: { participants: EventParticipant[] }) => {
  const { participants } = params;

  const { handleResetSearch, handleSetSearch, search } = useQueryParamsSearch();

  const { setValue: setRaceCategory, value: raceCategory } = useQueryParams({
    name: "race-category",
    defaultValue: "all",
    type: "string",
  });

  const { setValue: setPage, value: page } = useQueryParams({
    name: "page",
    defaultValue: "1",
    type: "number",
  });

  const filteredParticipants = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return participants.filter((participant) => {
      const matchesSearch =
        participant.name.toLowerCase().includes(keyword) ||
        participant.bib.toLowerCase().includes(keyword);

      const matchesCategory =
        raceCategory === "all" || participant.categoryId === raceCategory;

      return matchesSearch && matchesCategory;
    });
  }, [participants, search, raceCategory]);

  // Pagination
  const lastPage = Math.ceil(filteredParticipants.length / TAKE);

  const currentPage = Number(page);

  const handlePrev = () => {
    if (currentPage === 1) return;

    setPage(String(currentPage - 1));
  };

  const handleNext = () => {
    if (currentPage === lastPage) return;

    setPage(String(currentPage + 1));
  };

  const paginatedParticipants = useMemo(() => {
    const startIndex = (currentPage - 1) * TAKE;

    return filteredParticipants.slice(startIndex, startIndex + TAKE);
  }, [filteredParticipants, currentPage]);

  const startData =
    filteredParticipants.length === 0 ? 0 : (currentPage - 1) * TAKE + 1;

  const endData = Math.min(currentPage * TAKE, filteredParticipants.length);

  return {
    handleResetSearch,
    handleSetSearch,
    search,
    raceCategory,
    setRaceCategory,
    paginatedParticipants,
    page: currentPage,
    lastPage,
    handlePrev,
    handleNext,
    startData,
    endData,
  };
};

export default useDaftarPeserta;
