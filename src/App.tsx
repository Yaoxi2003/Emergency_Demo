import React from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { AiAssistantDesktop } from "./screens/AiAssistantDesktop";
import { Audio } from "./screens/Audio";
import { CheckInForm } from "./screens/CheckInForm";
import { HomeDesktop } from "./screens/HomeDesktop";
import { OnlineCheckIn } from "./screens/OnlineCheckIn";
import { ProcessTracking } from "./screens/ProcessTracking";
import { SelfServiceKit } from "./screens/SelfServiceKit";

const router = createBrowserRouter([
  {
    path: "/*",
    element: <HomeDesktop />,
  },
  {
    path: "/home-u8226-desktop",
    element: <HomeDesktop />,
  },
  {
    path: "/audio",
    element: <Audio />,
  },
  {
    path: "/ai-assistant-u8226-desktop",
    element: <AiAssistantDesktop />,
  },
  {
    path: "/online-checku45in-u8226-desktop",
    element: <OnlineCheckIn />,
  },
  {
    path: "/checku45in-form",
    element: <CheckInForm />,
  },
  {
    path: "/processu45tracking",
    element: <ProcessTracking />,
  },
  {
    path: "/selfu45service-kit-u8226-desktop",
    element: <SelfServiceKit />,
  },
]);

export const App = () => {
  return <RouterProvider router={router} />;
};
