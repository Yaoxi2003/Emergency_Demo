import React from "react";
import { Avatar, AvatarFallback } from "../../../../components/ui/avatar";

export const ProfileSubsection = (): JSX.Element => {
  return (
    <section className="w-full px-16 py-28 bg-white">
      <div className="max-w-screen-xl mx-auto flex items-center gap-20 opacity-0 animate-fade-in">
        <Avatar className="w-36 h-36 flex-shrink-0 bg-[#4a90e2]">
          <AvatarFallback className="bg-[#4a90e2] text-[#fffcfc] text-5xl [font-family:'Nunito_Sans',Helvetica] font-normal">
            YY
          </AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-6 flex-1 max-w-screen-md">
          <h1 className="[font-family:'Nunito',Helvetica] font-bold text-black text-[56px] leading-[67.2px]">
            Welcome Back, Yang
          </h1>

          <p className="[font-family:'Nunito_Sans',Helvetica] font-normal text-black text-lg leading-[27px]">
            Here&apos;s your current emergency visit progress. Stay informed,
            comfortable, and connected while you wait.
          </p>
        </div>
      </div>
    </section>
  );
};
