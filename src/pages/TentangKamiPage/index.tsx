import HeaderSeo from "../../components/HeaderSeo";
import useScrollToTop from "../../hooks/useScrollToTop";
import TentangKamiView from "../../views/TentangKamiView";

const TentangKamiPage = () => {
  useScrollToTop();
  return (
    <>
      <HeaderSeo title="Dispora Sport Event - Platform Pendaftaran dan Informasi Event Olahraga" />

      <TentangKamiView />
    </>
  );
};

export default TentangKamiPage;
