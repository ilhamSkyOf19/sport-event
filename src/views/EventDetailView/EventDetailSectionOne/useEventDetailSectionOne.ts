import { useParams } from "react-router-dom";
import type { EventSportDetail } from "../../../models/eventSportDetail.model";
import { useMemo } from "react";
import { eventSportDetailData } from "../../../datas/eventSportDetail.data";

const useEventDetailSectionOne = () => {
  // get params
  const { id } = useParams<{ id: string | undefined }>();

  const eventDetail: EventSportDetail | null | undefined = useMemo(() => {
    if (!id) return;

    const parseId = parseInt(id);

    return eventSportDetailData.find((event) => event.eventId === parseId);
  }, [id]);

  return { eventDetail };
};

export default useEventDetailSectionOne;
