import { ArrowLeftIcon } from "lucide-react";
import React from "react";
import { Button } from "../../components/ui/button";
import { useNavigate } from "react-router-dom";

export const Audio = (): JSX.Element => {
  const navigate = useNavigate();
  return (
    <div
      className="inline-flex flex-col items-start w-full"
      data-model-id="1:4327"
    >
      <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-[#010b17]">
        <div className="flex flex-col max-w-screen-xl w-full items-center gap-20">
          <div className="flex flex-col items-start gap-20 w-full">
            <Button
              variant="outline"
              className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms] inline-flex items-center gap-2.5 px-5 py-2.5 h-auto rounded-[15px] border-2 border-white bg-transparent text-white hover:bg-white/10 hover:text-white transition-colors"
              onClick={() => navigate(-1)}
            >
              <ArrowLeftIcon className="w-[60px] h-[60px]" />
              <span className="font-heading-h4 font-[number:var(--heading-h4-font-weight)] text-[length:var(--heading-h4-font-size)] tracking-[var(--heading-h4-letter-spacing)] leading-[var(--heading-h4-line-height)] [font-style:var(--heading-h4-font-style)]">
                Back
              </span>
            </Button>

            <img
              className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms] w-full h-auto max-h-[394px] object-contain"
              alt="Ai audio"
              src="https://c.animaapp.com/mhhkajwb06OFta/img/ai-audio-1.png"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
