import HeaderSeo from "../../components/HeaderSeo";
import useScrollToHash from "../../hooks/useScrollToHash.hook";
import EventDetailView from "../../views/EventDetailView";

const EventDetailPage = () => {
  useScrollToHash();
  return (
    <>
      <HeaderSeo title="Daftar Event Olahraga - Dispora Sport Event Kota Metro" />

      <EventDetailView />
    </>
  );
};

export default EventDetailPage;
