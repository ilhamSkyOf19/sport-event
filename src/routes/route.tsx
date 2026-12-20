import { createBrowserRouter } from "react-router-dom";
import LayoutPage from "../layouts/LayoutPage";
import HomePage from "../pages/HomePage";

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
        element: <div></div>,
      },
    ],
  },
]);

export default route;
