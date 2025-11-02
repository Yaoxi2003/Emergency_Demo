import React, { useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Label } from "../../../../components/ui/label";
import {
  RadioGroup,
  RadioGroupItem,
} from "../../../../components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";

export const FormWrapperSubsection = (): JSX.Element => {
  const [symptom, setSymptom] = useState("");
  const [severity, setSeverity] = useState<string | undefined>(undefined);
  const [fever, setFever] = useState<string | undefined>(undefined);
  const [lastMedication, setLastMedication] = useState<string | undefined>(
    undefined,
  );
  const [itemChoice, setItemChoice] = useState<string | undefined>(undefined);
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="flex flex-col w-full items-center gap-20 px-16 py-[70px] bg-white">
        <div className="flex-col max-w-screen-xl gap-20 w-full flex items-center">
          <div className="flex flex-col items-start gap-4 w-full max-w-[560px] translate-y-[-1rem] animate-fade-in opacity-0">
            <h3 className="font-heading-h3 text-[#0c0a01]">Your comfort kit is unlock.</h3>
            <p className="font-text-medium-normal text-[#0c0a01]">
              Please open the self-service kit and collect your approved reliefs. Take only what you need and follow the on-screen instructions for safe use.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col w-full items-center gap-20 px-16 py-[70px] bg-white">
      <div className="flex-col max-w-screen-xl gap-20 w-full flex items-center">
        <form onSubmit={onSubmit} className="inline-flex gap-[30px] flex-col items-start w-full max-w-[480px] translate-y-[-1rem] animate-fade-in opacity-0">
          <div className="flex w-full gap-2 flex-col items-start">
            <Label htmlFor="symptom" className="font-paragraph-medium text-[#111b2b]">
              Describe your current symptom
            </Label>
            <Input
              id="symptom"
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              placeholder="e.g. mild nausea or stomach cramps"
              className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] shadow-inner-shadow-default h-auto px-3 py-2.5"
            />
          </div>

          <div className="flex w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <div className="flex flex-col gap-2">
              <Label className="font-paragraph-medium text-[#111b2b]">
                How severe is your discomfort right now?
              </Label>
              <RadioGroup value={severity} onValueChange={setSeverity} className="flex items-center gap-4">
                {["1", "2", "3", "4", "5"].map((n) => (
                  <div key={n} className="flex items-center gap-2">
                    <RadioGroupItem value={n} id={`severity-${n}`} />
                    <Label htmlFor={`severity-${n}`}>{n}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>

          <div className="flex w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:300ms]">
            <div className="flex flex-col gap-2">
              <Label className="font-paragraph-medium text-[#111b2b]">
                Do you currently have a fever?
              </Label>
              <RadioGroup value={fever} onValueChange={setFever} className="flex items-center gap-4">
                {[
                  { v: "Yes", l: "Yes" },
                  { v: "No", l: "No" },
                ].map((opt) => (
                  <div key={opt.v} className="flex items-center gap-2">
                    <RadioGroupItem value={opt.v} id={`fever-${opt.v}`} />
                    <Label htmlFor={`fever-${opt.v}`}>{opt.l}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>

          <div className="flex w-full gap-2 flex-col items-start translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            <Label htmlFor="last-med" className="font-paragraph-medium text-[#111b2b]">
              When was your last dose of any medication?
            </Label>
            <Select value={lastMedication} onValueChange={setLastMedication}>
              <SelectTrigger id="last-med" className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] shadow-inner-shadow-default h-auto px-3 py-2.5">
                <SelectValue placeholder="Select one" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="<4h">Less than 4 hours ago</SelectItem>
                <SelectItem value="4-8h">4–8 hours ago</SelectItem>
                <SelectItem value=">8h">More than 8 hours ago</SelectItem>
                <SelectItem value="na">Not applicable</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex w-full gap-2 flex-col items-start translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:500ms]">
            <Label htmlFor="item-choice" className="font-paragraph-medium text-[#111b2b]">
              Which comfort item would you like to request?
            </Label>
            <Select value={itemChoice} onValueChange={setItemChoice}>
              <SelectTrigger id="item-choice" className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] shadow-inner-shadow-default h-auto px-3 py-2.5">
                <SelectValue placeholder="Select an item" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Hydration salts">Hydration salts</SelectItem>
                <SelectItem value="Heat pack">Heat pack</SelectItem>
                <SelectItem value="Pain relief sachet">Pain relief sachet</SelectItem>
                <SelectItem value="Sanitary pad">Sanitary pad</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex w-full items-start gap-3 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
            <input
              id="consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 w-4 h-4 border border-[#cfd9e0] rounded"
            />
            <Label htmlFor="consent" className="font-paragraph-medium text-[#111b2b]">
              I understand this is not a medical prescription and agree to use items responsibly
            </Label>
          </div>

          <Button
            type="submit"
            disabled={!consent}
            className="w-full bg-[#4a90e2] hover:bg-[#3a7bc8] disabled:opacity-50 disabled:pointer-events-none text-white rounded-md font-text-regular-medium h-auto px-10 py-3 transition-colors translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]"
          >
            Submit
          </Button>
        </form>
      </div>
    </section>
  );
};
