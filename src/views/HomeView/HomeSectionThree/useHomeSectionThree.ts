import { useMemo, useState } from "react";
import useQueryParams from "../../../hooks/useQeryParams.hook";
import useQueryParamsSearch from "../../../hooks/useQueryParamsSearch.hook";
import { eventSportData } from "../../../datas/eventSport.data";

const MAX_EVENTS: number = 4;

const useHomeSectionThree = () => {
  const { handleSetSearch, search, handleResetSearch } = useQueryParamsSearch();

  const { value: statusEventValue, setValue: handleSetValueStatusEvent } =
    useQueryParams({
      name: "statusEvent",
      defaultValue: 1,
      type: "number",
    });

  const { value: eventValue, setValue: handleSetValueEvent } = useQueryParams({
    name: "event",
    defaultValue: 1,
    type: "number",
  });

  const [initialEvents] = useState(() =>
    [...eventSportData]
      .filter((item) => item.status === 3)
      .sort(() => Math.random() - 0.5)
      .slice(0, MAX_EVENTS),
  );

  const events = useMemo(() => {
    const hasSearch = search.trim().length > 0;

    // Tampilan awal
    if (
      Number(eventValue) === 1 &&
      Number(statusEventValue) === 1 &&
      !hasSearch
    ) {
      return initialEvents;
    }

    let result = eventSportData;

    // Filter cabor
    if (Number(eventValue) !== 1) {
      result = result.filter((item) => item.category === Number(eventValue));
    }

    // Filter status
    if (Number(statusEventValue) !== 1) {
      result = result.filter(
        (item) => item.status === Number(statusEventValue),
      );
    }

    // Search nama event
    if (hasSearch) {
      const keyword = search.trim().toLowerCase();

      result = result.filter((item) =>
        item.title.toLowerCase().includes(keyword),
      );
    }

    return result.slice(0, 4);
  }, [eventValue, statusEventValue, search, initialEvents]);

  return {
    handleResetSearch,
    search,
    handleSetSearch,

    statusEventValue,
    handleSetValueStatusEvent,

    eventValue,
    handleSetValueEvent,

    events,
  };
};

export default useHomeSectionThree;
