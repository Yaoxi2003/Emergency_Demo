import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Link } from "react-router-dom";

export const LayoutSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 px-4 sm:px-6 md:px-16 py-16 md:py-28 bg-[#ecf3fc]">
      <div className="flex-col max-w-screen-xl items-start gap-20 w-full flex">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-20 w-full">
          <div className="flex flex-col items-start gap-8 md:w-1/2 translate-y-[-1rem] animate-fade-in opacity-0">
            <div className="flex flex-col items-start gap-4 w-full">
              <div className="flex flex-col items-start gap-6 w-full">
                <h2 className="w-full font-heading-h2 font-[number:var(--heading-h2-font-weight)] text-[#0c0a01] text-[length:var(--heading-h2-font-size)] tracking-[var(--heading-h2-letter-spacing)] leading-[var(--heading-h2-line-height)] [font-style:var(--heading-h2-font-style)]">
                  Multilingual support when you need it most
                </h2>

                <p className="w-full font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-medium-normal-font-size)] tracking-[var(--text-medium-normal-letter-spacing)] leading-[var(--text-medium-normal-line-height)] [font-style:var(--text-medium-normal-font-style)]">
                  Our AI assistant breaks down language barriers, providing
                  clear communication in multiple languages. Get instant help
                  and understanding during stressful medical moments.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <Button
                variant="outline"
                className="h-auto px-10 py-3 rounded-md font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)] border-[#0c0a0126] hover:bg-[#0c0a010a] transition-colors"
                asChild
              >
                <Link to="/ai-assistant-u8226-desktop">Talk now</Link>
              </Button>

              <Button
                variant="ghost"
                className="h-auto gap-2 px-0 rounded-md font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)] hover:bg-transparent hover:opacity-70 transition-opacity"
                asChild
              >
                <Link to="/ai-assistant-u8226-desktop">
                  Explore
                  <ChevronRightIcon className="w-6 h-6" />
                </Link>
              </Button>
            </div>
          </div>

          <img
            className="w-full md:w-1/2 h-48 sm:h-64 md:h-[640px] rounded-lg object-cover translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]"
            alt="Placeholder image"
            src="https://c.animaapp.com/mhhkajwb06OFta/img/placeholder-image-1.png"
          />
        </div>
      </div>
    </section>
  );
};
