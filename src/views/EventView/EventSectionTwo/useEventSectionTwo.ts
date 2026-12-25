import { useMemo, useState } from "react";

import useQueryParams from "../../../hooks/useQeryParams.hook";
import useQueryParamsSearch from "../../../hooks/useQueryParamsSearch.hook";

import { eventSportData } from "../../../datas/eventSport.data";
import { useSearchParams } from "react-router-dom";
import { cabor as caborData } from "../../../utils/constant";

const useEventSectionTwo = () => {
  const { handleSetSearch, search, handleResetSearch } = useQueryParamsSearch();
  const [, setSearchParams] = useSearchParams();

  const { value: caborParams, setValue: handleCaborParams } = useQueryParams({
    name: "cabor",
    defaultValue: 1,
    type: "number",
  });

  const { value: statusEventParams, setValue: handleSetStatusEventParams } =
    useQueryParams({
      name: "statusEvent",
      defaultValue: 1,
      type: "number",
    });

  const { value: jarakLombaParams, setValue: handleSetJarakLombaParams } =
    useQueryParams({
      name: "jarakLomba",
      defaultValue: 1,
      type: "number",
    });

  // Event awal secara acak, hanya status pendaftaran dibuka
  const [initialEvents] = useState(() =>
    [...eventSportData]
      .filter((item) => item.status !== 5)
      .sort(() => Math.random() - 0.5),
  );

  // Filter event berdasarkan query params dan pencarian
  const filteredEvents = useMemo(() => {
    let result = eventSportData;

    // Filter cabor
    if (Number(caborParams) !== 1) {
      result = result.filter((item) => item.category === Number(caborParams));
    }

    // Filter status
    if (Number(statusEventParams) !== 1) {
      result = result.filter(
        (item) => item.status === Number(statusEventParams),
      );
    }

    // Filter jarak khusus Running
    if (Number(caborParams) === 2 && Number(jarakLombaParams) > 1) {
      result = result.filter((item) =>
        item.distance?.includes(Number(jarakLombaParams)),
      );
    }

    // Filter pencarian berdasarkan judul
    if (search.trim()) {
      const keyword = search.trim().toLowerCase();

      result = result.filter((item) =>
        item.title.toLowerCase().includes(keyword),
      );
    }

    return result;
  }, [caborParams, statusEventParams, jarakLombaParams, search]);

  const filteredEventsNoPass = useMemo(() => {
    if (statusEventParams !== 5) {
      return filteredEvents.filter((item) => item.status !== 5);
    } else {
      return filteredEvents;
    }
  }, [filteredEvents]);

  // Gunakan initialEvents jika tidak ada filter atau pencarian
  const hasFilter =
    Number(caborParams) !== 1 ||
    Number(statusEventParams) !== 1 ||
    search.trim().length > 0;

  const events = hasFilter ? filteredEventsNoPass : initialEvents;

  const pastEvents = useMemo(() => {
    if (statusEventParams && statusEventParams !== 1) return null;
    return filteredEvents.filter((item) => item.status === 5);
  }, [statusEventParams, caborParams, filteredEvents]);

  const handleResetParams = () => {
    setSearchParams((currentParams) => {
      const params = new URLSearchParams(currentParams);

      params.delete("cabor");
      params.delete("jarakLomba");
      params.delete("statusEvent");
      params.delete("search");
      params.delete("page");

      return params;
    });
  };

  const caborWithCount = useMemo(() => {
    return caborData.map((item) => {
      const count =
        item.id === 1
          ? eventSportData.length
          : eventSportData.filter((event) => event.category === item.id).length;

      return {
        ...item,
        count,
      };
    });
  }, []);
  return {
    caborWithCount,
    handleSetSearch,
    search,
    handleResetSearch,

    caborParams,
    handleCaborParams,
    filteredEventsNoPass,

    jarakLombaParams,
    handleSetJarakLombaParams,

    statusEventParams,
    handleSetStatusEventParams,

    events,
    pastEvents,
    handleResetParams,
  };
};

export default useEventSectionTwo;
