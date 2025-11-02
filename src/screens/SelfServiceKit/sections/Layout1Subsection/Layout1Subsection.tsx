import React from "react";

const contentBlocks = [
  {
    title: "Fill in the form below",
    description: [
      "Start by entering your basic information and current symptoms.",
      "The system will ask a few quick safety questions—such as how severe your pain is or whether you have a fever—to confirm that the items are suitable for you.",
      "Once submitted, your profile is securely stored and reviewed by staff if needed.",
    ],
    hasBorder: true,
  },
  {
    title: "Unlock self-service kit embed in kiosk",
    description: [
      "After completing the form, the kiosk screen will display unlock button.",
      'Scan your code or tap "Unlock" to open the embedded self-service compartment.',
      "Only eligible users can unlock the kit—each request is linked to your check-in profile for traceability.",
    ],
    hasBorder: false,
  },
  {
    title: "Get the treatments from kiosk",
    description: [
      "The kiosk will dispense the approved items—such as hydration salts, a heat pack, or a mild pain-relief sachet.",
      "All items are single-use, sanitized, and limited per person to ensure safety.",
      "Please follow on-screen instructions carefully and contact a nurse if your symptoms worsen.",
    ],
    hasBorder: false,
  },
];

export const Layout1Subsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-white">
      <div className="flex flex-col max-w-screen-xl items-start gap-20 w-full">
        <div className="flex items-center gap-20 w-full">
          <div className="flex flex-col items-start gap-10 flex-1">
            {contentBlocks.map((block, index) => (
              <div
                key={index}
                className={`flex flex-col items-start justify-center gap-4 ${
                  block.hasBorder ? "pl-8 border-l border-[#0c0a01]" : "pl-8"
                } w-full opacity-0 translate-y-[-1rem] animate-fade-in`}
                style={
                  {
                    "--animation-delay": `${index * 200}ms`,
                  } as React.CSSProperties
                }
              >
                <h3 className="font-heading-h4 font-[number:var(--heading-h4-font-weight)] text-[#0c0a01] text-[length:var(--heading-h4-font-size)] tracking-[var(--heading-h4-letter-spacing)] leading-[var(--heading-h4-line-height)] [font-style:var(--heading-h4-font-style)]">
                  {block.title}
                </h3>
                <p className="font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] [font-style:var(--text-regular-normal-font-style)]">
                  {block.description.map((line, lineIndex) => (
                    <React.Fragment key={lineIndex}>
                      {line}
                      {lineIndex < block.description.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <img
            className="h-[600px] flex-1 opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:600ms]"
            alt="Tabs content"
            src="https://c.animaapp.com/mhhkajwb06OFta/img/tabs-content.svg"
          />
        </div>
      </div>
    </section>
  );
};
