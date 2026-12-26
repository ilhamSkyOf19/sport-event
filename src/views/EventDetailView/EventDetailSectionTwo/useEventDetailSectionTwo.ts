import { useState } from "react";
import type {
  EventRaceCategory,
  EventSportDetail,
} from "../../../models/eventSportDetail.model";
import { useNavigate } from "react-router-dom";

const useEventDetailSectionTwo = (params: {
  eventDetail: EventSportDetail;
}) => {
  const { eventDetail } = params;

  const navigate = useNavigate();
  const [raceChoose, setRaceChoose] = useState<EventRaceCategory | null>(null);

  const handleSetRaceChoose = (raceId: string) => {
    const findData = eventDetail.raceCategories.find(
      (item) => item.id === raceId,
    );

    if (!findData) return;

    setRaceChoose(findData);
  };

  const handleToRaceCategory = () => {
    navigate("#race-category");
  };

  return {
    raceChoose,
    handleSetRaceChoose,
    handleToRaceCategory,
  };
};

export default useEventDetailSectionTwo;
