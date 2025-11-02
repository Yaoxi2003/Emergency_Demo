import React from "react";
import { Button } from "../../../../components/ui/button";

export const Header1Subsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-white">
      <div className="flex flex-col max-w-screen-xl items-start gap-20 w-full">
        <div className="flex flex-col max-w-screen-md items-start gap-6 w-full translate-y-[-1rem] animate-fade-in opacity-0">
          <h1 className="self-stretch font-heading-h1 font-[number:var(--heading-h1-font-weight)] text-[#0c0a01] text-[length:var(--heading-h1-font-size)] tracking-[var(--heading-h1-letter-spacing)] leading-[var(--heading-h1-line-height)] [font-style:var(--heading-h1-font-style)]">
            Self-service Kit
          </h1>

          <p className="self-stretch font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-medium-normal-font-size)] tracking-[var(--text-medium-normal-letter-spacing)] leading-[var(--text-medium-normal-line-height)] [font-style:var(--text-medium-normal-font-style)]">
            Eligible patients can request low-risk comfort items to ease
            symptoms while waiting. Simple, secure, and recorded to your
            profile.
          </p>
        </div>

        <Button className="h-auto px-10 py-3 bg-[#4a90e2] hover:bg-[#3a7bc8] rounded-md font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-white text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] transition-colors">
          Call Nurse For Help
        </Button>
      </div>
    </section>
  );
};
