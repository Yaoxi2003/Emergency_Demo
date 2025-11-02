import React from "react";
import { Footer2Subsection } from "./sections/Footer2Subsection";
import { FormWrapperSubsection } from "./sections/FormWrapperSubsection";
import { Header1Subsection } from "./sections/Header1Subsection";
import { Layout1Subsection } from "./sections/Layout1Subsection";
import { Navbar2Subsection } from "./sections/Navbar2Subsection";
import { FloatingAudioButton } from "../../components/FloatingAudioButton";

export const SelfServiceKit = (): JSX.Element => {
  return (
    <main className="flex flex-col w-full" data-model-id="1:2525">
      <Navbar2Subsection />
      <Header1Subsection />
      <Layout1Subsection />
      <FormWrapperSubsection />
      <Footer2Subsection />
      <FloatingAudioButton />
    </main>
  );
};
