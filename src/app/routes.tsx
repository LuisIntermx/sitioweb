import { createBrowserRouter, Navigate } from "react-router";
import { Slide01 } from "./components/slides/Slide01";
import { Slide02 } from "./components/slides/Slide02";
import { Slide03 } from "./components/slides/Slide03";
import { Slide04 } from "./components/slides/Slide04";
import { Slide05 } from "./components/slides/Slide05";
import { Slide06 } from "./components/slides/Slide06";
import { Slide07 } from "./components/slides/Slide07";
import { Slide08 } from "./components/slides/Slide08";
import { Slide09 } from "./components/slides/Slide09";
import { Slide10 } from "./components/slides/Slide10";
import { Slide11 } from "./components/slides/Slide11";
import { Slide12 } from "./components/slides/Slide12";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Slide01,
  },
  {
    path: "/slide/1",
    element: <Navigate to="/" replace />,
  },
  {
    path: "/slide/2",
    Component: Slide02,
  },
  {
    path: "/slide/3",
    Component: Slide03,
  },
  {
    path: "/slide/4",
    Component: Slide04,
  },
  {
    path: "/slide/5",
    Component: Slide05,
  },
  {
    path: "/slide/6",
    Component: Slide06,
  },
  {
    path: "/slide/7",
    Component: Slide07,
  },
  {
    path: "/slide/8",
    Component: Slide08,
  },
  {
    path: "/slide/9",
    Component: Slide09,
  },
  {
    path: "/slide/10",
    Component: Slide10,
  },
  {
    path: "/slide/11",
    Component: Slide11,
  },
  {
    path: "/slide/12",
    Component: Slide12,
  },
]);