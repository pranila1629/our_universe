import { createBrowserRouter } from "react-router";
import { FrontPage } from "./components/FrontPage";
import { UniversePage } from "./components/UniversePage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: FrontPage,
  },
  {
    path: "/universe",
    Component: UniversePage,
  },
]);
