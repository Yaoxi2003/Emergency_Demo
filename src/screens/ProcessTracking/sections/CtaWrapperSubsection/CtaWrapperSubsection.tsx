import React, { useState } from "react";
import { Button } from "../../../../components/ui/button";

const ctaButtons = [
  {
    label: "Call Nurse",
  },
  {
    label: "Email me my current queue update",
  },
];

export const CtaWrapperSubsection = (): JSX.Element => {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const handleClick = (label: string) => {
    if (label === "Email me my current queue update") {
      setSuccessMsg(
        "Success! We’ve emailed your current queue status and estimate to your registered address."
      );
      // Auto-hide after a while
      window.setTimeout(() => setSuccessMsg(null), 4000);
    }
  };
  return (
    <section className="flex flex-col w-full items-center gap-20 pt-10 pb-20 px-16 bg-white">
      <div className="flex-col max-w-screen-xl items-start gap-20 w-full flex">
        <div className="inline-flex items-start gap-4 md:gap-10 opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:200ms] flex-wrap">
          {ctaButtons.map((button, index) => (
            <Button
              key={index}
              onClick={() => handleClick(button.label)}
              className="h-auto px-5 md:px-10 py-3 bg-[#4a90e2] hover:bg-[#3a7bc8] rounded-md border border-solid transition-colors"
            >
              <span className="font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-white text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] whitespace-nowrap [font-style:var(--text-regular-medium-font-style)]">
                {button.label}
              </span>
            </Button>
          ))}
        </div>

        {successMsg && (
          <div className="mt-4 inline-flex items-center gap-3 rounded-md border border-green-200 bg-green-50 px-4 py-3 text-green-800 shadow-sm">
            <svg className="w-5 h-5 text-green-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 10-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <p className="font-text-regular-normal">{successMsg}</p>
          </div>
        )}
      </div>
    </section>
  );
};
