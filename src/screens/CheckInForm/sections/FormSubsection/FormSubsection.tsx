import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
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

export const FormSubsection = (): JSX.Element => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState<string | undefined>(undefined);
  const [symptom, setSymptom] = useState("");
  const [duration, setDuration] = useState<string | undefined>(undefined);
  const [painLevel, setPainLevel] = useState<string | undefined>(undefined);
  const [fever, setFever] = useState<string | undefined>(undefined);
  const [vomitingOrDiarrhea, setVomitingOrDiarrhea] = useState<string | undefined>(
    undefined,
  );
  const [medication, setMedication] = useState("");
  const [allergies, setAllergies] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (name?.trim()) {
        localStorage.setItem("fullName", name.trim());
      }
      localStorage.setItem("checkinSubmitted", "1");
    } catch {}
    navigate("/online-checku45in-u8226-desktop");
  };

  return (
    <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-white">
      <div className="items-center flex flex-col max-w-screen-xl gap-20 w-full">
        <form
          className="flex flex-col w-full max-w-[480px] items-start gap-[20px]"
          onSubmit={onSubmit}
        >
          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
            <Label htmlFor="full-name" className="font-paragraph-medium text-[#111b2b]">
              Full Name
            </Label>
            <Input
              id="full-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter your full name"
              className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] px-3 py-2.5"
            />
          </div>

          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:100ms]">
            <Label htmlFor="dob" className="font-paragraph-medium text-[#111b2b]">
              Date of Birth
            </Label>
            <Input
              id="dob"
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] px-3 py-2.5"
            />
          </div>

          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <Label htmlFor="gender" className="font-paragraph-medium text-[#111b2b]">
              Gender
            </Label>
            <Select value={gender} onValueChange={setGender}>
              <SelectTrigger id="gender" className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] px-3 py-2.5 h-auto">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Male">Male</SelectItem>
                <SelectItem value="Female">Female</SelectItem>
                <SelectItem value="Prefer not to say">Prefer not to say</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:300ms]">
            <Label htmlFor="symptom" className="font-paragraph-medium text-[#111b2b]">
              Main Symptom
            </Label>
            <Input
              id="symptom"
              value={symptom}
              onChange={(e) => setSymptom(e.target.value)}
              placeholder="e.g. Stomach pain and vomiting"
              className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] px-3 py-2.5"
            />
          </div>

          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            <Label htmlFor="duration" className="font-paragraph-medium text-[#111b2b]">
              When did your symptoms start?
            </Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger id="duration" className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] px-3 py-2.5 h-auto">
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Less than 6 hours">Less than 6 hours</SelectItem>
                <SelectItem value="6–24 hours">6–24 hours</SelectItem>
                <SelectItem value="More than 1 day">More than 1 day</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:500ms]">
            <Label className="font-paragraph-medium text-[#111b2b]">
              Pain Level (1–5)
            </Label>
            <RadioGroup
              value={painLevel}
              onValueChange={setPainLevel}
              className="flex items-center gap-4"
            >
              {["1", "2", "3", "4", "5"].map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <RadioGroupItem value={n} id={`pain-${n}`} />
                  <Label htmlFor={`pain-${n}`}>{n}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
            <Label className="font-paragraph-medium text-[#111b2b]">
              Do you have a fever?
            </Label>
            <RadioGroup value={fever} onValueChange={setFever} className="flex items-center gap-4">
              {[
                { v: "Yes", l: "Yes" },
                { v: "No", l: "No" },
                { v: "Not sure", l: "Not sure" },
              ].map((opt) => (
                <div key={opt.v} className="flex items-center gap-2">
                  <RadioGroupItem value={opt.v} id={`fever-${opt.v}`} />
                  <Label htmlFor={`fever-${opt.v}`}>{opt.l}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:700ms]">
            <Label className="font-paragraph-medium text-[#111b2b]">
              Vomiting or diarrhea?
            </Label>
            <RadioGroup
              value={vomitingOrDiarrhea}
              onValueChange={setVomitingOrDiarrhea}
              className="flex items-center gap-4"
            >
              {[
                { v: "Yes", l: "Yes" },
                { v: "No", l: "No" },
              ].map((opt) => (
                <div key={opt.v} className="flex items-center gap-2">
                  <RadioGroupItem value={opt.v} id={`vd-${opt.v}`} />
                  <Label htmlFor={`vd-${opt.v}`}>{opt.l}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
            <Label htmlFor="medication" className="font-paragraph-medium text-[#111b2b]">
              Current Medication
            </Label>
            <Input
              id="medication"
              value={medication}
              onChange={(e) => setMedication(e.target.value)}
              placeholder="e.g. Paracetamol 500mg"
              className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] px-3 py-2.5"
            />
          </div>

          <div className="flex flex-col w-full items-start gap-2 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:900ms]">
            <Label htmlFor={`allergies`} className="font-paragraph-medium text-[#111b2b]">
              Allergies
            </Label>
            <Input
              id="allergies"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              placeholder="e.g. Penicillin"
              className="w-full bg-white rounded-md border border-solid border-[#cfd9e0] px-3 py-2.5"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[#4a90e2] hover:bg-[#4a90e2]/90 text-white rounded-md px-10 py-3 font-text-regular-medium h-auto translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms] transition-colors"
          >
            Submit
          </Button>
        </form>
      </div>
    </section>
  );
};
