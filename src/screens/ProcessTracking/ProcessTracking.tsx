import React from "react";
import { CtaWrapperSubsection } from "./sections/CtaWrapperSubsection";
import { Footer1Subsection } from "./sections/Footer1Subsection";
import { Navbar1Subsection } from "./sections/Navbar1Subsection";
import { ProfileSubsection } from "./sections/ProfileSubsection";
import { UserDataSubsection } from "./sections/UserDataSubsection";
import { FloatingAudioButton } from "../../components/FloatingAudioButton";

export const ProcessTracking = (): JSX.Element => {
  return (
    <div
      className="flex flex-col w-full min-h-screen bg-background"
      data-model-id="1:4106"
    >
      <Navbar1Subsection />
      <main className="flex-1 flex flex-col">
        <ProfileSubsection />
        <CtaWrapperSubsection />
        <UserDataSubsection />
      </main>
      <Footer1Subsection />
      <FloatingAudioButton />
    </div>
  );
};
