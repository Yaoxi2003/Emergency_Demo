import React from "react";
import { Button } from "../../../../components/ui/button";
import { Link } from "react-router-dom";

const nextStepsData = [
  {
    title: "AI Assistant",
    description: "Ask common questions in plain language, any time.",
    hasBlueAccent: true,
  },
  {
    title: "Self-service Kit",
    description: "Check eligibility and request comfort items while you wait.",
    hasBlueAccent: false,
  },
  {
    title: "Process tracking",
    description: "See your status, estimated wait, and next steps.",
    hasBlueAccent: false,
  },
];

export const ContactSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 px-16 py-20 bg-white">
      <div className="flex flex-col max-w-screen-xl items-start gap-20 w-full">
        <header className="flex flex-col max-w-screen-md items-start gap-4 w-full translate-y-[-1rem] animate-fade-in opacity-0">
          <div className="flex flex-col items-center gap-6 self-stretch w-full">
            <h2 className="self-stretch font-heading-h2 font-[number:var(--heading-h2-font-weight)] text-[#0c0a01] text-[length:var(--heading-h2-font-size)] tracking-[var(--heading-h2-letter-spacing)] leading-[var(--heading-h2-line-height)] [font-style:var(--heading-h2-font-style)]">
              What would you do next
            </h2>

            <p className="self-stretch font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-medium-normal-font-size)] tracking-[var(--text-medium-normal-letter-spacing)] leading-[var(--text-medium-normal-line-height)] [font-style:var(--text-medium-normal-font-style)]">
              A triage nurse will confirm your details shortly. Urgent cases may
              be seen first.
            </p>
          </div>
        </header>

        <div className="flex items-start gap-20 self-stretch w-full">
          <div className="flex-col max-w-[480px] items-start gap-10 flex flex-1">
            {nextStepsData.map((item, index) => (
              <article
                key={index}
                className={`flex flex-col items-start justify-center gap-6 ${
                  item.hasBlueAccent
                    ? "pl-8 border-l-4 border-[#4a90e2]"
                    : "pl-8"
                } pr-0 py-0 self-stretch w-full bg-white translate-y-[-1rem] animate-fade-in opacity-0`}
                style={
                  {
                    "--animation-delay": `${200 + index * 200}ms`,
                  } as React.CSSProperties
                }
              >
                <div className="flex flex-col items-start gap-4 self-stretch w-full">
                  <h3 className="self-stretch font-heading-h5 font-[number:var(--heading-h5-font-weight)] text-[#0c0a01] text-[length:var(--heading-h5-font-size)] tracking-[var(--heading-h5-letter-spacing)] leading-[var(--heading-h5-line-height)] [font-style:var(--heading-h5-font-style)]">
                    {item.title}
                  </h3>

                  <p className="self-stretch font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] [font-style:var(--text-regular-normal-font-style)]">
                    {item.description}
                  </p>
                </div>

                {index === 0 ? (
                  <Button
                    variant="link"
                    className="h-auto p-0 self-stretch [font-family:'Open_Sans',Helvetica] font-semibold text-[#0c0a01] text-base tracking-[0] leading-6 underline"
                    asChild
                  >
                    <Link to="/ai-assistant-u8226-desktop">Learn more</Link>
                  </Button>
                ) : (
                  <Button
                    variant="link"
                    className="h-auto p-0 self-stretch [font-family:'Open_Sans',Helvetica] font-semibold text-[#0c0a01] text-base tracking-[0] leading-6 underline"
                  >
                    Learn more
                  </Button>
                )}
              </article>
            ))}
          </div>

          <div className="items-center justify-between self-stretch flex flex-1 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
            <img
              className="flex-1 min-w-[300px] max-w-[600px] grow self-stretch rounded-lg object-cover"
              alt="Healthcare professionals assisting patient"
              src="https://c.animaapp.com/mhhkajwb06OFta/img/tab-pane-1.png"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
