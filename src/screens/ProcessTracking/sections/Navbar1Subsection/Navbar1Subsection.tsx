import React, { useEffect, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "../../../../components/ui/avatar";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home" },
  { label: "Check-in" },
  { label: "Your Process" },
  { label: "Self-service Kit" },
  { label: "AI-assistant" },
];

export const Navbar1Subsection = (): JSX.Element => {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <nav className="flex flex-col items-center w-full bg-[#ecf3fc] border-b border-[#0c0a0126]">
      <header className="flex h-[72px] items-center justify-between px-4 sm:px-6 md:px-16 py-0 w-full max-w-full">
        <div className="flex items-center gap-6">
          <div className="flex items-center justify-center gap-2.5 p-2.5">
            <h1 className="font-['Caveat'] font-bold text-[#3b9ab8] text-4xl">
              Healthman
            </h1>
          </div>

          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded hover:bg-[#0c0a010a]"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => {
              const to =
                link.label === "Home"
                  ? "/home-u8226-desktop"
                  : link.label === "Check-in"
                  ? "/checku45in-form"
                  : link.label === "Your Process"
                  ? "/processu45tracking"
                  : link.label === "Self-service Kit"
                  ? "/selfu45service-kit-u8226-desktop"
                  : link.label === "AI-assistant"
                  ? "/ai-assistant-u8226-desktop"
                  : undefined;
              return to ? (
                <Link
                  key={index}
                  to={to}
                  className="font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] whitespace-nowrap [font-style:var(--text-regular-normal-font-style)] hover:text-[#3b9ab8] transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  key={index}
                  className="font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] whitespace-nowrap [font-style:var(--text-regular-normal-font-style)] hover:text-[#3b9ab8] transition-colors"
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>

        <AuthOrAvatar />
      </header>
      {mobileOpen && (
        <div className="md:hidden w-full px-4 pb-4">
          <nav className="flex flex-col gap-3 bg-white rounded-md border border-[#0c0a0126] p-4 shadow-sm">
            {navLinks.map((link, index) => {
              const to =
                link.label === "Home"
                  ? "/home-u8226-desktop"
                  : link.label === "Check-in"
                  ? "/checku45in-form"
                  : link.label === "Your Process"
                  ? "/processu45tracking"
                  : link.label === "Self-service Kit"
                  ? "/selfu45service-kit-u8226-desktop"
                  : link.label === "AI-assistant"
                  ? "/ai-assistant-u8226-desktop"
                  : undefined;
              return to ? (
                <Link key={index} to={to} onClick={() => setMobileOpen(false)} className="font-text-regular-normal text-[#0c0a01] hover:text-[#3b9ab8]">
                  {link.label}
                </Link>
              ) : (
                <button key={index} className="text-left font-text-regular-normal text-[#0c0a01] hover:text-[#3b9ab8]">
                  {link.label}
                </button>
              );
            })}
            <div className="mt-4">
              <AuthOrAvatar />
            </div>
          </nav>
        </div>
      )}
    </nav>
  );
};

const AuthOrAvatar = () => {
  const [initial, setInitial] = useState<string | null>(null);
  useEffect(() => {
    try {
      const fullName = localStorage.getItem("fullName") || "";
      const letter = fullName.trim().charAt(0).toUpperCase();
      setInitial(letter || null);
    } catch {
      setInitial(null);
    }
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem("fullName");
      localStorage.removeItem("checkinSubmitted");
    } catch {}
    setInitial(null);
  };

  if (initial) {
    return (
      <div className="flex items-center justify-center gap-4">
        <Link to="/processu45tracking" aria-label="User profile">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-[#4a90e2] text-white">{initial}</AvatarFallback>
          </Avatar>
        </Link>
        <Button
          variant="outline"
          className="h-auto px-3 py-1.5 rounded-md border border-solid border-[#0c0a0126] bg-transparent hover:bg-[#0c0a010a]"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-4">
      <Button
        variant="outline"
        className="h-auto px-5 py-2 border-[#0c0a0126] hover:bg-[#0c0a010a]"
        asChild
      >
        <Link to="/checku45in-form">Sign up</Link>
      </Button>
      <Button className="h-auto px-5 py-2 bg-[#4a90e2] hover:bg-[#3a7bc8]" asChild>
        <Link to="/checku45in-form">Login</Link>
      </Button>
    </div>
  );
};
