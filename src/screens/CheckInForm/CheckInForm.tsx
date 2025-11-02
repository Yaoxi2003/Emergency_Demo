import React, { useEffect } from "react";
import { FormSubsection } from "./sections/FormSubsection";
import { NavbarWrapperSubsection } from "./sections/NavbarWrapperSubsection";
import { SectionComponentNodeSubsection } from "./sections/SectionComponentNodeSubsection";
import { useNavigate } from "react-router-dom";
import { FloatingAudioButton } from "../../components/FloatingAudioButton";

export const CheckInForm = (): JSX.Element => {
  const navigate = useNavigate();
  useEffect(() => {
    try {
      if (localStorage.getItem("checkinSubmitted") === "1") {
        navigate("/online-checku45in-u8226-desktop", { replace: true });
      }
    } catch {
    }
  }, [navigate]);
  return (
    <main className="flex flex-col w-full min-h-screen" data-model-id="1:4223">
      <NavbarWrapperSubsection />
      <FormSubsection />
      <SectionComponentNodeSubsection />
      <FloatingAudioButton />
    </main>
  );
};
