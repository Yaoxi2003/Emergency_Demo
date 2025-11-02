import React from "react";
import { ContainerWrapperSubsection } from "./sections/ContainerWrapperSubsection";
import { CtaSubsection } from "./sections/CtaSubsection";
import { DivWrapperSubsection } from "./sections/DivWrapperSubsection";
import { FooterSubsection } from "./sections/FooterSubsection";
import { HeaderSubsection } from "./sections/HeaderSubsection";
import { LayoutSubsection } from "./sections/LayoutSubsection";
import { LayoutWrapperSubsection } from "./sections/LayoutWrapperSubsection";
import { NavbarSubsection } from "./sections/NavbarSubsection";
import { FloatingAudioButton } from "../../components/FloatingAudioButton";

export const HomeDesktop = (): JSX.Element => {
  return (
    <main className="flex flex-col items-start w-full" data-model-id="1:204">
      <NavbarSubsection />
      <HeaderSubsection />
      <LayoutSubsection />
      <ContainerWrapperSubsection />
      <LayoutWrapperSubsection />
      <DivWrapperSubsection />
      <CtaSubsection />
      <FooterSubsection />
      <FloatingAudioButton />
    </main>
  );
};
