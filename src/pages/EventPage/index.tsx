import HeaderSeo from "../../components/HeaderSeo";
import useScrollToTop from "../../hooks/useScrollToTop";
import EventView from "../../views/EventView";

const EventPage = () => {
  useScrollToTop();
  return (
    <>
      <HeaderSeo title="Daftar Event Olahraga - Dispora Sport Event Kota Metro" />

      <EventView />
    </>
  );
};

export default EventPage;
