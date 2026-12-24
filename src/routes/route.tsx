import { createBrowserRouter } from "react-router-dom";
import LayoutPage from "../layouts/LayoutPage";
import HomePage from "../pages/HomePage";
import EventPage from "../pages/EventPage";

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
        element: <EventPage />,
      },
    ],
  },
]);

export default route;
