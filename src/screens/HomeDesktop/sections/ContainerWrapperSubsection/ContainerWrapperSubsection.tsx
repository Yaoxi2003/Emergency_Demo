import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Link } from "react-router-dom";

export const ContainerWrapperSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 px-4 sm:px-6 md:px-16 py-16 md:py-28 bg-white">
      <div className="flex-col max-w-screen-xl items-start gap-20 w-full flex">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-20 w-full">
          <img
            className="w-full md:w-1/2 h-48 sm:h-64 md:h-80 lg:h-[420px] rounded-lg object-cover translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]"
            alt="Placeholder image"
            src="https://c.animaapp.com/mhhkajwb06OFta/img/placeholder-image-2.png"
          />

          <div className="flex flex-col items-start gap-8 w-full md:w-1/2 md:pl-6 lg:pl-10 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <div className="flex flex-col items-start gap-4 w-full">
              <div className="flex flex-col items-start gap-6 w-full">
                <h2 className="w-full font-heading-h2 font-[number:var(--heading-h2-font-weight)] text-[#0c0a01] text-[length:var(--heading-h2-font-size)] tracking-[var(--heading-h2-letter-spacing)] leading-[var(--heading-h2-line-height)] [font-style:var(--heading-h2-font-style)]">
                  Stay informed every step of the way
                </h2>

                <p className="w-full font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-medium-normal-font-size)] tracking-[var(--text-medium-normal-letter-spacing)] leading-[var(--text-medium-normal-line-height)] [font-style:var(--text-medium-normal-font-style)]">
                  Track your emergency care journey in real time. Know exactly
                  where you are in the process and get accurate wait time
                  estimates.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
              <Button
                variant="outline"
                className="h-auto px-10 py-3 rounded-md border-[#0c0a0126] font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)] transition-colors hover:bg-accent"
                asChild
              >
                <Link to="/processu45tracking">Track status</Link>
              </Button>

              <Button
                variant="ghost"
                className="h-auto inline-flex items-center gap-2 p-0 rounded-md font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)] transition-colors hover:bg-transparent hover:opacity-70"
                asChild
              >
                <Link to="/processu45tracking" className="inline-flex items-center gap-2">
                  Details
                  <ChevronRightIcon className="w-6 h-6" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
