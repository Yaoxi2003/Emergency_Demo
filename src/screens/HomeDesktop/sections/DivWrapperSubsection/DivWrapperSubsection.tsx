import { ChevronRightIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../../components/ui/button";

const features = [
  {
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/minimize.svg",
    title: "Know how long you'll wait",
    description:
      "See your estimated waiting time and queue number instantly—no need to keep asking at the front desk.",
  },
  {
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/communication.svg",
    title: "Stay informed and supported",
    description:
      "Receive plain-language updates and answers from the AI assistant in your preferred language, anytime.",
  },
  {
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/support.svg",
    title: "Get small relief while you wait",
    description:
      "Access pain relief from kiosk kit when eligible—helping you stay comfortable before your turn.",
  },
];

export const DivWrapperSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-white">
      <div className="flex flex-col max-w-screen-xl items-center gap-20 w-full">
        <div className="flex flex-col max-w-screen-md items-center gap-4 w-full">
          <div className="inline-flex items-center translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
            <div className="relative w-fit mt-[-1.00px] font-heading-tagline font-[number:var(--heading-tagline-font-weight)] text-[#0c0a01] text-[length:var(--heading-tagline-font-size)] text-center tracking-[var(--heading-tagline-letter-spacing)] leading-[var(--heading-tagline-line-height)] whitespace-nowrap [font-style:var(--heading-tagline-font-style)]">
              Support
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 self-stretch w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <h2 className="text-[length:var(--heading-h2-font-size)] tracking-[var(--heading-h2-letter-spacing)] leading-[var(--heading-h2-line-height)] self-stretch mt-[-1.00px] font-heading-h2 font-[number:var(--heading-h2-font-weight)] text-[#0c0a01] text-center [font-style:var(--heading-h2-font-style)]">
              Make emergencies less overwhelming
            </h2>

            <p className="text-[length:var(--text-medium-normal-font-size)] leading-[var(--text-medium-normal-line-height)] self-stretch font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-center tracking-[var(--text-medium-normal-letter-spacing)] [font-style:var(--text-medium-normal-font-style)]">
              Emergency Care App transforms the hospital experience by putting
              patients first. We understand how stressful medical emergencies
              can be.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start gap-16 self-stretch w-full">
          <div className="flex items-start gap-12 self-stretch w-full">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-6 flex-1 translate-y-[-1rem] animate-fade-in opacity-0"
                style={
                  {
                    "--animation-delay": `${400 + index * 200}ms`,
                  } as React.CSSProperties
                }
              >
                <img
                  className="w-12 h-12"
                  alt={feature.title}
                  src={feature.icon}
                />

                <div className="flex flex-col items-center gap-6 self-stretch w-full">
                  <h3 className="text-[length:var(--heading-h4-font-size)] tracking-[var(--heading-h4-letter-spacing)] leading-[var(--heading-h4-line-height)] self-stretch mt-[-1.00px] font-heading-h4 font-[number:var(--heading-h4-font-weight)] text-[#0c0a01] text-center [font-style:var(--heading-h4-font-style)]">
                    {feature.title}
                  </h3>

                  <p className="text-[length:var(--text-regular-normal-font-size)] leading-[var(--text-regular-normal-line-height)] self-stretch font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0c0a01] text-center tracking-[var(--text-regular-normal-letter-spacing)] [font-style:var(--text-regular-normal-font-style)]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="gap-6 inline-flex items-center translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms]">
          <Button
            variant="outline"
            className="h-auto px-10 py-3 rounded-md border-[#0c0a0126]"
            asChild
          >
            <Link to="/selfu45service-kit-u8226-desktop">
              <span className="font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)]">
                Learn more
              </span>
            </Link>
          </Button>

          <Button
            variant="ghost"
            className="h-auto gap-2 px-0 rounded-md hover:bg-transparent"
          >
            <span className="font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)]">
              Get started
            </span>
            <ChevronRightIcon className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};
