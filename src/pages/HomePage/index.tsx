import HeaderSeo from "../../components/HeaderSeo";
import useScrollToTop from "../../hooks/useScrollToTop";
import HomeView from "../../views/HomeView";

const HomePage = () => {
  useScrollToTop();
  return (
    <>
      <HeaderSeo title="Dispora Sport Event - Platform Pendaftaran dan Informasi Event Olahraga" />

      <HomeView />
    </>
  );
};

export default HomePage;
