import { createBrowserRouter } from "react-router-dom";
import LayoutPage from "../layouts/LayoutPage";

const route = createBrowserRouter([
  {
    path: "*",
    element: <div></div>,
  },
  {
    path: "/",
    element: <LayoutPage />,
    children: [
      {
        index: true,
        element: (
          <div className="bg-dark-surface h-[200vh] w-full pt-20">
            <div className="bg-dark-surface h-screen w-full text-white">
              asdas
            </div>
            <div className="h-screen w-full bg-red-400">asdas</div>
          </div>
        ),
      },
      {
        path: "/event",
        element: <div></div>,
      },
    ],
  },
]);

export default route;
