import { ClockIcon } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Progress } from "../../../../components/ui/progress";

const progressData = [
  {
    title: "Queue number",
    content: "#074",
  },
  {
    title: "Estimated waiting time",
    content: "Estimated waiting time: 45 minutes",
  },
  {
    title: "Last update time",
    content: "Last updated at 10:42 AM",
  },
  {
    title: "Triage level",
    content: "Your triage category: Level 4 – Semi-urgent",
  },
];

const whileYouWaitData = [
  {
    title: "Hydration & Comfort:",
    content: `Staying hydrated is essential while waiting, especially if you feel weak or nauseous.\nWater dispensers are available in the waiting area, and the nearby Self-Service Kit offers safe comfort items such as hydration salts, heat packs, or mild pain relief.\nThese small steps help maintain your energy and reduce discomfort before your consultation.`,
  },
  {
    title: "Notification",
    content: `You don't need to worry about missing your turn — the system will automatically notify you when your doctor is almost ready.\nYou'll receive an alert on your device or the waiting screen about 10 minutes before your consultation, giving you enough time to prepare and move to the assigned area calmly.`,
  },
  {
    title: "Accessibility support",
    content: `If you require assistance — such as language interpretation, mobility help, or visual/audio support — please let staff know at any time.\nWe aim to make the waiting process safe, inclusive, and respectful for everyone.\nInterpreters and accessibility aids are available in most hospital areas.`,
  },
];

export const UserDataSubsection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-white">
      <div className="flex-col max-w-screen-xl items-start gap-20 w-full flex">
        <div className="flex flex-col items-start gap-2.5 w-full">
          <h2 className="font-heading-h3 font-[number:var(--heading-h3-font-weight)] text-black text-[length:var(--heading-h3-font-size)] tracking-[var(--heading-h3-letter-spacing)] leading-[var(--heading-h3-line-height)] [font-style:var(--heading-h3-font-style)]">
            Your Current Progress
          </h2>

          {progressData.map((item, index) => (
            <Card
              key={index}
              className="w-full bg-[linear-gradient(0deg,rgba(246,250,255,0.94)_0%,rgba(246,250,255,0.94)_100%),linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)] border-0 shadow-none"
            >
              <CardContent className="flex flex-col items-start justify-center gap-10 p-[50px]">
                <h3 className="font-heading-h4 font-[number:var(--heading-h4-font-weight)] text-black text-[length:var(--heading-h4-font-size)] tracking-[var(--heading-h4-letter-spacing)] leading-[var(--heading-h4-line-height)] whitespace-nowrap [font-style:var(--heading-h4-font-style)]">
                  {item.title}
                </h3>
                <p className="max-w-[870px] font-text-large-semi-bold font-[number:var(--text-large-semi-bold-font-weight)] text-black text-[length:var(--text-large-semi-bold-font-size)] tracking-[var(--text-large-semi-bold-letter-spacing)] leading-[var(--text-large-semi-bold-line-height)] [font-style:var(--text-large-semi-bold-font-style)]">
                  {item.content}
                </p>
              </CardContent>
            </Card>
          ))}

          <Card className="w-full bg-[linear-gradient(0deg,rgba(246,250,255,0.94)_0%,rgba(246,250,255,0.94)_100%),linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)] border-0 shadow-none">
            <CardContent className="flex flex-col items-start justify-center gap-10 p-[50px]">
              <h3 className="font-heading-h4 font-[number:var(--heading-h4-font-weight)] text-black text-[length:var(--heading-h4-font-size)] tracking-[var(--heading-h4-letter-spacing)] leading-[var(--heading-h4-line-height)] whitespace-nowrap [font-style:var(--heading-h4-font-style)]">
                Progress
              </h3>

              <p className="max-w-[870px] font-text-large-normal font-[number:var(--text-large-normal-font-weight)] text-black text-[length:var(--text-large-normal-font-size)] tracking-[var(--text-large-normal-letter-spacing)] leading-[var(--text-large-normal-line-height)] [font-style:var(--text-large-normal-font-style)]">
                Last updated at 10:42 AM
              </p>

              <div className="flex max-w-[663px] items-center gap-2 p-4 bg-neutralwhite rounded-lg">
                <div className="flex flex-col items-start justify-center gap-1 flex-1">
                  <div className="flex flex-col items-start justify-end w-full">
                    <div className="inline-flex items-end gap-2.5">
                      <span className="font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-neutralgray-50 text-[length:var(--text-small-semi-bold-font-size)] text-center tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] whitespace-nowrap [font-style:var(--text-small-semi-bold-font-style)]">
                        Your progress
                      </span>
                    </div>

                    <div className="flex justify-between w-full items-center">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-cyancyan-60 text-[length:var(--text-small-semi-bold-font-size)] text-center tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] whitespace-nowrap [font-style:var(--text-small-semi-bold-font-style)]">
                          75%
                        </span>
                        <span className="font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-cyancyan-60 text-[length:var(--text-small-semi-bold-font-size)] text-center tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] whitespace-nowrap [font-style:var(--text-small-semi-bold-font-style)]">
                          to complete
                        </span>
                      </div>

                      <div className="inline-flex justify-end gap-0.5 items-center">
                        <ClockIcon className="w-5 h-5 text-neutralgray-50" />
                        <span className="font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-neutralgray-50 text-[length:var(--text-small-semi-bold-font-size)] text-center tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] whitespace-nowrap [font-style:var(--text-small-semi-bold-font-style)]">
                          1h 31min
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex h-3 items-center w-full bg-neutralgray-20 rounded-[64px] overflow-hidden">
                    <Progress
                      value={75}
                      className="h-full [&>div]:bg-blueblue-70 bg-neutralgray-20"
                    />
                    <div className="absolute left-[37px] top-[calc(50%_-_2px)] w-1 h-1 bg-blueblue-10 rounded-sm" />
                    <div className="absolute left-20 top-[calc(50%_-_2px)] w-1 h-1 bg-blueblue-10 rounded-sm" />
                    <div className="absolute left-40 top-[calc(50%_-_2px)] w-1 h-1 bg-blueblue-70 rounded-sm" />
                    <div className="absolute left-[250px] top-[calc(50%_-_2px)] w-1 h-1 bg-blueblue-70 rounded-sm" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col items-start gap-2.5 w-full">
          <h2 className="font-heading-h3 font-[number:var(--heading-h3-font-weight)] text-black text-[length:var(--heading-h3-font-size)] tracking-[var(--heading-h3-letter-spacing)] leading-[var(--heading-h3-line-height)] whitespace-nowrap [font-style:var(--heading-h3-font-style)]">
            While You Wait
          </h2>

          {whileYouWaitData.map((item, index) => (
            <Card
              key={index}
              className="w-full bg-[linear-gradient(0deg,rgba(246,250,255,0.94)_0%,rgba(246,250,255,0.94)_100%),linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)] border-0 shadow-none"
            >
              <CardContent className="flex flex-col items-start justify-center gap-2.5 p-[50px]">
                <h3 className="font-heading-h4 font-[number:var(--heading-h4-font-weight)] text-black text-[length:var(--heading-h4-font-size)] tracking-[var(--heading-h4-letter-spacing)] leading-[var(--heading-h4-line-height)] whitespace-nowrap [font-style:var(--heading-h4-font-style)]">
                  {item.title}
                </h3>
                <p className="max-w-[870px] font-text-large-normal font-[number:var(--text-large-normal-font-weight)] text-black text-[length:var(--text-large-normal-font-size)] tracking-[var(--text-large-normal-letter-spacing)] leading-[var(--text-large-normal-line-height)] [font-style:var(--text-large-normal-font-style)] whitespace-pre-line">
                  {item.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
