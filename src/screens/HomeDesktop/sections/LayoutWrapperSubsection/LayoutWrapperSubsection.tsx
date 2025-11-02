import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../../components/ui/button";

export const LayoutWrapperSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-[#ecf3fc]">
      <div className="flex-col max-w-screen-xl items-start gap-20 w-full flex">
        <div className="flex flex-col lg:flex-row items-center gap-20 w-full">
          <div className="flex flex-col items-start gap-8 w-full lg:w-1/2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <div className="flex flex-col items-start gap-4 w-full">
              <div className="flex flex-col items-start gap-6 w-full">
                <h2 className="w-full font-heading-h2 font-[number:var(--heading-h2-font-weight)] text-[#0c0a01] text-[length:var(--heading-h2-font-size)] tracking-[var(--heading-h2-letter-spacing)] leading-[var(--heading-h2-line-height)] [font-style:var(--heading-h2-font-style)]">
                  Your personal comfort companion
                </h2>

                <p className="w-full font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-medium-normal-font-size)] tracking-[var(--text-medium-normal-letter-spacing)] leading-[var(--text-medium-normal-line-height)] [font-style:var(--text-medium-normal-font-style)]">
                  Eligible patients can request low-risk comfort items—like
                  hydration salts or heat packs—dispensed on-site to ease
                  discomfort while waiting.
                </p>

                <p className="w-full font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-medium-normal-font-size)] tracking-[var(--text-medium-normal-letter-spacing)] leading-[var(--text-medium-normal-line-height)] [font-style:var(--text-medium-normal-font-style)]">
                  Note — Not medical advice. Final decisions are made by
                  clinical staff.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <Button
                variant="outline"
                className="h-auto px-10 py-3 rounded-md border-[#0c0a0126] hover:bg-[#0c0a0105] transition-colors"
                asChild
              >
                <Link to="/selfu45service-kit-u8226-desktop">
                  <span className="font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)]">
                    Get treatment
                  </span>
                </Link>
              </Button>

              <Button
                variant="ghost"
                className="h-auto px-0 py-0 hover:bg-transparent hover:opacity-70 transition-opacity"
                asChild
              >
                <Link to="/selfu45service-kit-u8226-desktop">
                  <span className="font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)]">
                    Learn more
                  </span>
                  <ChevronRightIcon className="w-6 h-6 ml-2" />
                </Link>
              </Button>
            </div>
          </div>

          <img
            className="w-full lg:w-1/2 h-auto max-h-[640px] rounded-lg object-cover translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]"
            alt="Placeholder image"
            src="https://c.animaapp.com/mhhkajwb06OFta/img/placeholder-image-3.png"
          />
        </div>
      </div>
    </section>
  );
};
