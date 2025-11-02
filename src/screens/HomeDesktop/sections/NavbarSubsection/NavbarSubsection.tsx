import React, { useEffect, useState } from "react";
import { Button } from "../../../../components/ui/button";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback } from "../../../../components/ui/avatar";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home" },
  { label: "Check-in" },
  { label: "Your Process" },
  { label: "Self-service Kit" },
  { label: "AI-assistant" },
];

export const NavbarSubsection = (): JSX.Element => {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <section className="flex flex-col w-full items-center bg-[#ecf3fc] border-b border-solid border-[#0c0a0126]">
      <header className="flex h-[72px] items-center justify-between px-4 sm:px-6 md:px-16 py-0 w-full max-w-[1440px]">
        <div className="flex items-center justify-between flex-1 gap-6">
          <div className="inline-flex items-center gap-6 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
            <div className="inline-flex items-center justify-center gap-2.5 p-2.5">
              <h1 className="w-fit [font-family:'Caveat',Helvetica] font-bold text-[#3b9ab8] text-4xl tracking-[0] leading-normal">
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

            <nav className="hidden md:inline-flex items-center gap-8">
              {navItems.map((item, index) => {
                const to =
                  item.label === "Home"
                    ? "/home-u8226-desktop"
                    : item.label === "Check-in"
                    ? "/checku45in-form"
                    : item.label === "Your Process"
                    ? "/processu45tracking"
                    : item.label === "Self-service Kit"
                    ? "/selfu45service-kit-u8226-desktop"
                    : item.label === "AI-assistant"
                    ? "/ai-assistant-u8226-desktop"
                    : undefined;
                return to ? (
                  <Link
                    key={index}
                    to={to}
                    className="w-fit font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] whitespace-nowrap [font-style:var(--text-regular-normal-font-style)] hover:text-[#3b9ab8] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={index}
                    href="#"
                    className="w-fit font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] whitespace-nowrap [font-style:var(--text-regular-normal-font-style)] hover:text-[#3b9ab8] transition-colors"
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <AuthOrAvatar />
        </div>
      </header>

      {mobileOpen && (
        <div className="md:hidden w-full px-4 pb-4">
          <nav className="flex flex-col gap-3 bg-white rounded-md border border-[#0c0a0126] p-4 shadow-sm">
            {navItems.map((item, index) => {
              const to =
                item.label === "Home"
                  ? "/home-u8226-desktop"
                  : item.label === "Check-in"
                  ? "/checku45in-form"
                  : item.label === "Your Process"
                  ? "/processu45tracking"
                  : item.label === "Self-service Kit"
                  ? "/selfu45service-kit-u8226-desktop"
                  : item.label === "AI-assistant"
                  ? "/ai-assistant-u8226-desktop"
                  : undefined;
              return to ? (
                <Link
                  key={index}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className="font-text-regular-normal text-[#0c0a01] hover:text-[#3b9ab8]"
                >
                  {item.label}
                </Link>
              ) : (
                <a key={index} href="#" className="font-text-regular-normal text-[#0c0a01] hover:text-[#3b9ab8]">
                  {item.label}
                </a>
              );
            })}
            <div className="mt-4">
              <AuthOrAvatar />
            </div>
          </nav>
        </div>
      )}
    </section>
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
      <div className="inline-flex items-center gap-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <Link to="/processu45tracking" aria-label="User profile">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-[#4a90e2] text-white">{initial}</AvatarFallback>
          </Avatar>
        </Link>
        <Button
          variant="outline"
          className="h-auto px-3 py-1.5 rounded-md border border-solid border-[#0c0a0126] bg-transparent font-text-regular-medium text-[#0c0a01] hover:bg-[#0c0a0105] transition-colors"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-4 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
      <Button
        variant="outline"
        className="h-auto px-5 py-2 rounded-md border border-solid border-[#0c0a0126] bg-transparent font-text-regular-medium text-[#0c0a01] hover:bg-[#0c0a0105] transition-colors"
        asChild
      >
        <Link to="/checku45in-form">Sign up</Link>
      </Button>
      <Button className="h-auto px-5 py-2 bg-[#4a90e2] rounded-md border border-solid hover:bg-[#3a7bc8] font-text-regular-medium text-white transition-colors" asChild>
        <Link to="/checku45in-form">Login</Link>
      </Button>
    </div>
  );
};
