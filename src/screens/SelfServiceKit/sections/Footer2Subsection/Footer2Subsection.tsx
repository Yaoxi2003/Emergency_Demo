import React from "react";
import { Separator } from "../../../../components/ui/separator";

const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Support", href: "#support" },
  { label: "Contact", href: "#contact" },
  { label: "Help", href: "#help" },
];

const socialMediaLinks = [
  {
    name: "Facebook",
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/facebook.svg",
    href: "#facebook",
  },
  {
    name: "Instagram",
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/instagram.svg",
    href: "#instagram",
  },
  {
    name: "X",
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/x.svg",
    href: "#x",
  },
  {
    name: "LinkedIn",
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/linkedin.svg",
    href: "#linkedin",
  },
  {
    name: "YouTube",
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/youtube.svg",
    href: "#youtube",
  },
];

const legalLinks = [
  { label: "Privacy policy", href: "#privacy" },
  { label: "Terms of service", href: "#terms" },
  { label: "Cookie settings", href: "#cookies" },
];

export const Footer2Subsection = (): JSX.Element => {
  return (
    <footer className="flex flex-col items-center gap-20 px-16 py-20 w-full bg-[#ecf3fc]">
      <div className="flex flex-col max-w-screen-xl items-start gap-20 w-full">
        <nav className="flex flex-wrap items-center gap-10 w-full">
          <div className="inline-flex items-center justify-center gap-2.5 p-2.5">
            <div className="w-fit [font-family:'Caveat',Helvetica] font-bold text-[#3b9ab8] text-4xl">
              Healthman
            </div>
          </div>

          <div className="inline-flex items-start justify-center gap-8 flex-wrap">
            {navigationLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="w-fit font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-[#0c0a01] text-[length:var(--text-small-semi-bold-font-size)] tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] whitespace-nowrap [font-style:var(--text-small-semi-bold-font-style)] transition-colors hover:text-[#3b9ab8] cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3 flex-1">
            {socialMediaLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="w-6 h-6 transition-opacity hover:opacity-70 cursor-pointer"
                aria-label={social.name}
              >
                <img className="w-6 h-6" alt={social.name} src={social.icon} />
              </a>
            ))}
          </div>
        </nav>

        <div className="flex flex-col items-center gap-8 w-full">
          <Separator className="w-full" />

          <div className="inline-flex flex-wrap items-start justify-center gap-6">
            <div className="w-fit font-text-small-normal font-[number:var(--text-small-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-small-normal-font-size)] tracking-[var(--text-small-normal-letter-spacing)] leading-[var(--text-small-normal-line-height)] whitespace-nowrap [font-style:var(--text-small-normal-font-style)]">
              © 2024 Emergency Care App. All rights reserved.
            </div>

            {legalLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="w-fit font-text-small-link font-[number:var(--text-small-link-font-weight)] text-[#0c0a01] text-[length:var(--text-small-link-font-size)] tracking-[var(--text-small-link-letter-spacing)] leading-[var(--text-small-link-line-height)] underline whitespace-nowrap [font-style:var(--text-small-link-font-style)] transition-colors hover:text-[#3b9ab8] cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
