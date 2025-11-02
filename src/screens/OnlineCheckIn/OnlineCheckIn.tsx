import React from "react";
import { ContactSubsection } from "./sections/ContactSubsection";
import { DivSubsection } from "./sections/DivSubsection";
import { FooterWrapperSubsection } from "./sections/FooterWrapperSubsection";
import { HeaderWrapperSubsection } from "./sections/HeaderWrapperSubsection";
import { FloatingAudioButton } from "../../components/FloatingAudioButton";

export const OnlineCheckIn = (): JSX.Element => {
  return (
    <main
      className="flex flex-col items-start w-full min-h-screen"
      data-model-id="1:412"
    >
      <HeaderWrapperSubsection />
      <DivSubsection />
      <ContactSubsection />
      <FooterWrapperSubsection />
      <FloatingAudioButton />
    </main>
  );
};
