import { useFilterEvent } from "../../../stores/filterEvent.store";

const useSelectButtonInput = () => {
  const { event, setEvent } = useFilterEvent();

  return { event, setEvent };
};

export default useSelectButtonInput;
