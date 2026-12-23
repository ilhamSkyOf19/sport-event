import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

const LayoutPage = () => {
  return (
    <>
      <Navbar />

      <main className="w-full">
        <div className="flex w-full flex-col">
          <Outlet />
        </div>
      </main>

      <Footer />
    </>
  );
};

export default LayoutPage;
