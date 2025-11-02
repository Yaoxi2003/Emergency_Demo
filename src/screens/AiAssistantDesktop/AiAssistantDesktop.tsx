import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Link } from "react-router-dom";
import { Input } from "../../components/ui/input";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { FloatingAudioButton } from "../../components/FloatingAudioButton";
import { Menu, X } from "lucide-react";

const navigationLinks = [
  { label: "Home", href: "/home-u8226-desktop" },
  { label: "Check-in", href: "/checku45in-form" },
  { label: "Your Process", href: "/processu45tracking" },
  { label: "Self-service Kit", href: "/selfu45service-kit-u8226-desktop" },
  { label: "AI-assistant", href: "/ai-assistant-u8226-desktop" },
];

const footerLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#" },
  { label: "Support", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Help", href: "#" },
];

const socialIcons = [
  {
    Icon: FacebookIcon,
    alt: "Facebook",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/facebook.svg",
  },
  {
    Icon: InstagramIcon,
    alt: "Instagram",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/instagram.svg",
  },
  {
    Icon: TwitterIcon,
    alt: "X",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/x.svg",
  },
  {
    Icon: LinkedinIcon,
    alt: "Linked in",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/linkedin.svg",
  },
  {
    Icon: YoutubeIcon,
    alt: "Youtube",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/youtube.svg",
  },
];

const legalLinks = [
  { label: "Privacy policy", href: "#" },
  { label: "Terms of service", href: "#" },
  { label: "Cookie settings", href: "#" },
];

export const AiAssistantDesktop = (): JSX.Element => {
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "bot"; text: string }>>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const botReplies = [
    "I can help with triage steps and waiting time updates.",
    "Thanks for your question! A nurse will review shortly.",
    "Please stay close to your phone; we’ll notify you if anything changes.",
    "You can find restrooms and water near the main lobby.",
    "After-care details vary; I can share general guidance if you’d like.",
  ];

  const extraReplies = [
    "I can walk you through triage steps, explain what each stage means, and estimate typical waiting times based on current volume.",
    "A nurse will review your details shortly. If any urgent flags appear in your symptoms, you may be prioritized for a faster assessment.",
    "Please keep your phone nearby with the ringer on so we can reach you quickly when it is your turn or if additional information is needed.",
    "Facilities are available near the main lobby: restrooms, water stations, and charging points. If you need help, the front desk can assist you.",
    "After-care varies by condition. Common guidance includes rest, hydration, and monitoring symptoms. I can share general steps or trusted resources.",
    "If your symptoms worsen while you wait — for example, severe pain, difficulty breathing, chest pressure, or dizziness — alert staff immediately for reassessment.",
    "Typical flow: check-in, triage assessment, waiting area, clinician evaluation, necessary tests or treatment, and discharge instructions. I can expand on any step.",
    "Wait estimates can shift when critical emergencies arrive. We do our best to keep times accurate, but safety requires us to prioritize urgent cases.",
    "Your privacy matters. Only authorized staff can view your information, and anything shared here is stored securely for clinical review.",
    "If you prefer simpler language or translated materials, let us know. We can provide clear explanations and links in multiple languages.",
    "For comfort, consider a sweater, a snack, and a phone charger. Peak times can extend waits, and we want you to be as comfortable as possible.",
    "You can ask about likely tests, typical timelines, and how results are shared. I'll keep answers practical and easy to follow.",
  ];
  const allReplies = [...botReplies, ...extraReplies];

  const handleSend = () => {
    const text = inputValue.trim();
    if (!text) return;
    const reply = allReplies[Math.floor(Math.random() * allReplies.length)];
    setMessages((prev) => [...prev, { role: "user", text }, { role: "bot", text: reply }]);
    setInputValue("");
  };

  return (
    <div
      className="inline-flex flex-col items-start w-full"
      data-model-id="1:497"
    >
      <header className="flex flex-col items-center w-full bg-[#ecf3fc] border-b border-solid border-[#0c0a0126]">
        <nav className="flex h-[72px] items-center justify-around px-4 sm:px-6 md:px-16 py-0 w-full max-w-screen-2xl bg-transparent">
          <div className="justify-between flex-1 grow flex items-center">
            <div className="inline-flex items-center gap-6 flex-[0_0_auto]">
              <div className="inline-flex items-center justify-center gap-2.5 p-2.5 flex-[0_0_auto]">
                <div className="w-fit mt-[-1.00px] [font-family:'Caveat',Helvetica] font-bold text-[#3b9ab8] text-4xl tracking-[0] leading-[normal]">
                  Healthman
                </div>
              </div>

              <button
                className="md:hidden inline-flex items-center justify-center p-2 rounded hover:bg-[#0c0a0105]"
                aria-label="Toggle menu"
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              <div className="hidden md:inline-flex items-center gap-8 flex-[0_0_auto]">
                {navigationLinks.map((link, index) => {
                  const isRouterLink = link.href.startsWith("/");
                  return isRouterLink ? (
                    <Link
                      key={index}
                      to={link.href}
                      className="w-fit mt-[-1.00px] font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] whitespace-nowrap [font-style:var(--text-regular-normal-font-style)] transition-colors hover:text-[#3b9ab8]"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      key={index}
                      href={link.href}
                      className="w-fit mt-[-1.00px] font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] whitespace-nowrap [font-style:var(--text-regular-normal-font-style)] transition-colors hover:text-[#3b9ab8]"
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>

            <AuthOrAvatar />
          </div>
        </nav>
      </header>
      {mobileOpen && (
        <div className="md:hidden w-full px-4 pb-4">
          <nav className="flex flex-col gap-3 bg-white rounded-md border border-[#0c0a0126] p-4 shadow-sm">
            {navigationLinks.map((item, index) => (
              item.href.startsWith("/") ? (
                <Link key={index} to={item.href} onClick={() => setMobileOpen(false)} className="font-text-regular-normal text-[#0c0a01] hover:text-[#3b9ab8]">
                  {item.label}
                </Link>
              ) : (
                <a key={index} href={item.href} className="font-text-regular-normal text-[#0c0a01] hover:text-[#3b9ab8]">
                  {item.label}
                </a>
              )
            ))}
            <div className="mt-4">
              <AuthOrAvatar />
            </div>
          </nav>
        </div>
      )}

      <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-white">
        <div className="flex flex-col max-w-screen-xl items-start gap-20 w-full">
          <div className="flex flex-col max-w-screen-md items-start gap-6 w-full">
            <h1 className="self-stretch mt-[-1.00px] font-heading-h1 font-[number:var(--heading-h1-font-weight)] text-[#0c0a01] text-[length:var(--heading-h1-font-size)] tracking-[var(--heading-h1-letter-spacing)] leading-[var(--heading-h1-line-height)] [font-style:var(--heading-h1-font-style)] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
              AI assistant - Nova
            </h1>

            <p className="self-stretch font-text-medium-normal font-[number:var(--text-medium-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-medium-normal-font-size)] tracking-[var(--text-medium-normal-letter-spacing)] leading-[var(--text-medium-normal-line-height)] [font-style:var(--text-medium-normal-font-style)] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
              Get quick answers about triage, waiting times, hospital
              facilities, and after-care—in your language and without medical
              jargon.
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col w-full items-center gap-20 px-16 py-28 bg-white">
        <div className="flex-col max-w-screen-xl gap-20 w-full flex items-center">
          <div className="flex flex-col max-w-screen-md items-center gap-8 w-full">
            <div className="flex-col gap-6 flex items-center self-stretch w-full">
              <h2 className="self-stretch mt-[-1.00px] font-heading-h1 font-[number:var(--heading-h1-font-weight)] text-[#0c0a01] text-[length:var(--heading-h1-font-size)] text-center tracking-[var(--heading-h1-letter-spacing)] leading-[var(--heading-h1-line-height)] [font-style:var(--heading-h1-font-style)] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
                Need some help while you wait?
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 self-stretch w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
              <div className="flex items-start gap-4 self-stretch w-full">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask a question…"
                  className="flex-1 h-[50px] px-3 py-2 rounded-md border border-solid border-[#0c0a0126] font-text-regular-normal font-[number:var(--text-regular-normal-font-weight)] text-[length:var(--text-regular-normal-font-size)] tracking-[var(--text-regular-normal-letter-spacing)] leading-[var(--text-regular-normal-line-height)] [font-style:var(--text-regular-normal-font-style)] placeholder:text-[#0c0a0199]"
                />

                <Button className="h-auto px-10 py-3 bg-[#4a90e2] rounded-md hover:bg-[#3a7bc8] transition-colors" onClick={handleSend}>
                  <span className="font-text-regular-medium font-[number:var(--text-regular-medium-font-weight)] text-white text-[length:var(--text-regular-medium-font-size)] tracking-[var(--text-regular-medium-letter-spacing)] leading-[var(--text-regular-medium-line-height)] [font-style:var(--text-regular-medium-font-style)]">
                    Send
                  </span>
                </Button>
              </div>

              <div className="flex flex-col gap-3 w-full mt-2">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={
                      m.role === "user"
                        ? "self-end max-w-[80%] bg-[#e9f2ff] text-[#0c0a01] px-4 py-2 rounded-lg shadow"
                        : "self-start max-w-[80%] bg-[#f4f4f5] text-[#0c0a01] px-4 py-2 rounded-lg shadow"
                    }
                  >
                    <p className="font-text-regular-normal">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="flex flex-col items-center gap-20 px-4 sm:px-6 md:px-16 py-20 w-full bg-[#ecf3fc]">
        <div className="flex flex-col items-start gap-20 w-full">
          <div className="gap-10 flex flex-wrap items-center self-stretch w-full">
            <div className="inline-flex items-center justify-center gap-2.5 p-2.5 flex-[0_0_auto]">
              <div className="w-fit mt-[-1.00px] [font-family:'Caveat',Helvetica] font-bold text-[#3b9ab8] text-4xl tracking-[0] leading-[normal]">
                Healthman
              </div>
            </div>

            <nav className="inline-flex items-start justify-center gap-6 md:gap-8 flex-[0_0_auto] flex-wrap">
              {footerLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="w-fit mt-[-1.00px] font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-[#0c0a01] text-[length:var(--text-small-semi-bold-font-size)] tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] whitespace-nowrap [font-style:var(--text-small-semi-bold-font-style)] transition-colors hover:text-[#3b9ab8]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-3 flex-1 grow flex-wrap">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="transition-opacity hover:opacity-70"
                >
                  <img className="w-6 h-6" alt={social.alt} src={social.src} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-8 self-stretch w-full">
            <img
              className="self-stretch w-full h-px mt-[-1.00px] object-cover"
              alt="Divider"
              src="https://c.animaapp.com/mhhkajwb06OFta/img/divider.svg"
            />

            <div className="inline-flex items-start gap-4 md:gap-6 flex-[0_0_auto] flex-wrap">
              <div className="w-fit mt-[-1.00px] font-text-small-normal font-[number:var(--text-small-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-small-normal-font-size)] tracking-[var(--text-small-normal-letter-spacing)] leading-[var(--text-small-normal-line-height)] whitespace-nowrap [font-style:var(--text-small-normal-font-style)]">
                © 2024 Emergency Care App. All rights reserved.
              </div>

              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="w-fit mt-[-1.00px] font-text-small-link font-[number:var(--text-small-link-font-weight)] text-[#0c0a01] text-[length:var(--text-small-link-font-size)] tracking-[var(--text-small-link-letter-spacing)] leading-[var(--text-small-link-line-height)] underline whitespace-nowrap [font-style:var(--text-small-link-font-style)] transition-colors hover:text-[#3b9ab8]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
      <FloatingAudioButton />
    </div>
  );
};
const AuthOrAvatar = () => {
  const [initial, setInitial] = React.useState<string | null>(null);
  React.useEffect(() => {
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
      <div className="inline-flex items-center justify-center gap-4 flex-[0_0_auto]">
        <Link to="/processu45tracking" aria-label="User profile">
          <Avatar className="h-9 w-9">
            <AvatarFallback className="bg-[#4a90e2] text-white">{initial}</AvatarFallback>
          </Avatar>
        </Link>
        <Button
          variant="outline"
          className="h-auto px-3 py-1.5 rounded-md border border-solid border-[#0c0a0126] bg-transparent hover:bg-[#0c0a0105] transition-colors"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center justify-center gap-4 flex-[0_0_auto]">
      <Button variant="outline" className="h-auto px-5 py-2 rounded-md border border-solid border-[#0c0a0126] bg-transparent hover:bg-[#0c0a0105] transition-colors" asChild>
        <Link to="/checku45in-form">
          <span className="font-text-regular-medium">Sign up</span>
        </Link>
      </Button>
      <Button className="h-auto px-5 py-2 bg-[#4a90e2] rounded-md hover:bg-[#3a7bc8] transition-colors" asChild>
        <Link to="/checku45in-form">
          <span className="font-text-regular-medium text-white">Login</span>
        </Link>
      </Button>
    </div>
  );
};
