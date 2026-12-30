import HeaderSeo from "../../components/HeaderSeo";
import useScrollToTop from "../../hooks/useScrollToTop";
import EventDetailView from "../../views/EventDetailView";

const EventDetailPage = () => {
  useScrollToTop();
  return (
    <>
      <HeaderSeo title="Daftar Event Olahraga - Dispora Sport Event Kota Metro" />

      <EventDetailView />
    </>
  );
};

export default EventDetailPage;
