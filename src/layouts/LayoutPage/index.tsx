import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";

const LayoutPage = () => {
  return (
    <>
      <Navbar />

      <main className="w-full">
        <div className="flex w-full flex-col">
          <Outlet />
        </div>
      </main>
    </>
  );
};

export default LayoutPage;
