import { createBrowserRouter } from "react-router-dom";
import LayoutPage from "../layouts/LayoutPage";
import HomePage from "../pages/HomePage";
import EventPage from "../pages/EventPage";
import EventDetailPage from "../pages/EventDetailPage";
import TentangKamiPage from "../pages/TentangKamiPage";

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
        element: <HomePage />,
      },
      {
        path: "/event",
        children: [
          {
            index: true,
            element: <EventPage />,
          },
          {
            path: ":id",
            element: <EventDetailPage />,
          },
        ],
      },
      {
        path: "/tentang-kami",
        element: <TentangKamiPage />,
      },
    ],
  },
]);

export default route;
