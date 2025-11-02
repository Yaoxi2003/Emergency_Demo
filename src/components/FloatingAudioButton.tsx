import React from "react";
import { Link } from "react-router-dom";
import { HeadphonesIcon } from "lucide-react";

export const FloatingAudioButton = (): JSX.Element => {
  return (
    <Link
      to="/audio"
      aria-label="Open audio assistance"
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[#4a90e2] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 hover:bg-[#3a7bc8]"
    >
      <HeadphonesIcon className="w-6 h-6" />
    </Link>
  );
};

