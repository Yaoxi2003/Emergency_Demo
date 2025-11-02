import { CheckCircle2Icon } from "lucide-react";
import React from "react";

export const DivSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 pt-[120px] pb-20 px-16 bg-white">
      <div className="flex flex-col max-w-screen-xl items-start gap-20 w-full">
        <div className="flex flex-col max-w-[890px] items-start gap-[50px] opacity-0 translate-y-[-1rem] animate-fade-in">
          <div className="flex items-center gap-[45px] w-full">
            <CheckCircle2Icon
              className="w-20 h-20 text-green-500"
              strokeWidth={1.5}
            />

            <h1 className="font-heading-h1 font-[number:var(--heading-h1-font-weight)] text-[#0c0a01] text-[length:var(--heading-h1-font-size)] tracking-[var(--heading-h1-letter-spacing)] leading-[var(--heading-h1-line-height)] [font-style:var(--heading-h1-font-style)]">
              Check-in successfully
            </h1>
          </div>

          <h3 className="font-heading-h3 font-[number:var(--heading-h3-font-weight)] text-[#0c0a01] text-[length:var(--heading-h3-font-size)] tracking-[var(--heading-h3-letter-spacing)] leading-[var(--heading-h3-line-height)] [font-style:var(--heading-h3-font-style)]">
            Your queue number: #074
          </h3>

          <h6 className="font-heading-h6 font-[number:var(--heading-h6-font-weight)] text-[#0c0a01] text-[length:var(--heading-h6-font-size)] tracking-[var(--heading-h6-letter-spacing)] leading-[var(--heading-h6-line-height)] [font-style:var(--heading-h6-font-style)]">
            We&apos;ll notify you when you&apos;re nearly up.
          </h6>
        </div>
      </div>
    </section>
  );
};
