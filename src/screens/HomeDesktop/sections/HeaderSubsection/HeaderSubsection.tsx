import React from "react";
import { Button } from "../../../../components/ui/button";
import { Link } from "react-router-dom";

export const HeaderSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-white">
      <div className="flex flex-col max-w-screen-xl items-center gap-20 w-full">
        <div className="flex flex-col max-w-screen-md w-full items-center gap-8">
          <div className="flex flex-col items-center gap-6 w-full">
            <h1 className="w-full font-heading-h1 font-[number:var(--heading-h1-font-weight)] text-[#0c0a01] text-[length:var(--heading-h1-font-size)] text-center tracking-[var(--heading-h1-letter-spacing)] leading-[var(--heading-h1-line-height)] [font-style:var(--heading-h1-font-style)] translate-y-[-1rem] animate-fade-in opacity-0">
              Streamline your emergency visit
            </h1>

            <p className="w-full font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-medium-normal-font-size)] text-center tracking-[var(--text-medium-normal-letter-spacing)] leading-[var(--text-medium-normal-line-height)] [font-style:var(--text-medium-normal-font-style)] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
              Start with online check-in to reduce uncertainty and admin time.
              Track your place in the queue, get plain-language updates, and
              access comfort support while you wait.
            </p>
          </div>

          <div className="inline-flex items-start gap-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            <Button className="h-auto px-10 py-3 bg-[#4a90e2] rounded-md border border-solid hover:bg-[#4a90e2]/90 transition-colors" asChild>
              <Link to="/checku45in-form">
                <span className="font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-white text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)]">
                  Check-in
                </span>
              </Link>
            </Button>
          </div>
        </div>

        <img
          className="min-w-[300px] max-w-screen-xl max-h-[720px] h-[720px] rounded-lg w-full object-cover translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]"
          alt="Placeholder image"
          src="https://c.animaapp.com/mhhkajwb06OFta/img/placeholder-image.png"
        />
      </div>
    </section>
  );
};
