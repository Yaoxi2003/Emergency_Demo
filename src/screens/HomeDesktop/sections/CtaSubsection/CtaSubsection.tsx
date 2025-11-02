import React from "react";
import { Button } from "../../../../components/ui/button";
import { Link } from "react-router-dom";

export const CtaSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center relative bg-white">
      <div className="flex flex-col items-center gap-20 px-16 py-28 relative w-full">
        <div className="flex flex-col max-w-screen-xl items-center gap-20 relative w-full">
          <div className="flex flex-col max-w-screen-md items-center gap-8 relative w-full">
            <div className="flex flex-col items-center gap-6 relative w-full">
              <h2 className="text-[length:var(--heading-h2-font-size)] tracking-[var(--heading-h2-letter-spacing)] leading-[var(--heading-h2-line-height)] relative w-full font-heading-h2 font-[number:var(--heading-h2-font-weight)] text-[#0c0a01] text-center [font-style:var(--heading-h2-font-style)] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
                Your health journey starts here
              </h2>

              <p className="text-[length:var(--text-medium-normal-font-size)] leading-[var(--text-medium-normal-line-height)] relative w-full font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-center tracking-[var(--text-medium-normal-letter-spacing)] [font-style:var(--text-medium-normal-font-style)] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
                Download the app and experience a smarter, more compassionate
                approach to emergency care
              </p>
            </div>

            <div className="inline-flex items-start gap-4 relative translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
              <Button className="h-auto px-10 py-3 bg-[#4a90e2] hover:bg-[#3a7bc8] rounded-md border border-solid font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-white text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)] transition-colors" asChild>
                <Link to="/checku45in-form">Check-in</Link>
              </Button>

              <Button
                variant="outline"
                className="h-auto px-10 py-3 rounded-md border border-solid border-[#0c0a0126] hover:bg-[#0c0a010a] font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)] transition-colors"
                asChild
              >
                <Link to="/selfu45service-kit-u8226-desktop">Learn more</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <img
        className="min-w-[400px] max-w-[1440px] max-h-[810px] h-[810px] relative w-full object-cover translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]"
        alt="Placeholder image"
        src="https://c.animaapp.com/mhhkajwb06OFta/img/placeholder-image-4.png"
      />
    </section>
  );
};
