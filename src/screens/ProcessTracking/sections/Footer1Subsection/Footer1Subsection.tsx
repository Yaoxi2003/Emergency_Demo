import React from "react";
import { Separator } from "../../../../components/ui/separator";

const navigationLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#" },
  { label: "Support", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Help", href: "#" },
];

const socialLinks = [
  {
    name: "Facebook",
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/facebook.svg",
  },
  {
    name: "Instagram",
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/instagram.svg",
  },
  { name: "X", icon: "https://c.animaapp.com/mhhkajwb06OFta/img/x.svg" },
  {
    name: "Linked in",
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/linkedin.svg",
  },
  {
    name: "Youtube",
    icon: "https://c.animaapp.com/mhhkajwb06OFta/img/youtube.svg",
  },
];

const legalLinks = [
  { label: "Privacy policy", href: "#" },
  { label: "Terms of service", href: "#" },
  { label: "Cookie settings", href: "#" },
];

export const Footer1Subsection = (): JSX.Element => {
  return (
    <footer className="flex flex-col items-center gap-20 px-16 py-20 w-full bg-[#ecf3fc]">
      <div className="flex flex-col max-w-screen-xl items-start gap-20 w-full">
        <div className="flex items-center gap-10 w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          <div className="inline-flex items-center justify-center gap-2.5 p-2.5">
            <h2 className="w-fit mt-[-1.00px] [font-family:'Caveat',Helvetica] font-bold text-[#3b9ab8] text-4xl tracking-[0] leading-[normal]">
              Healthman
            </h2>
          </div>

          <nav className="inline-flex items-start justify-center gap-8">
            {navigationLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="w-fit mt-[-1.00px] font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-[#0c0a01] text-[length:var(--text-small-semi-bold-font-size)] tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] whitespace-nowrap [font-style:var(--text-small-semi-bold-font-style)] hover:text-[#3b9ab8] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3 flex-1">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href="#"
                className="w-6 h-6 hover:opacity-70 transition-opacity"
                aria-label={social.name}
              >
                <img className="w-6 h-6" alt={social.name} src={social.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          <Separator className="w-full" />

          <div className="inline-flex items-start gap-6">
            <p className="w-fit mt-[-1.00px] font-text-small-normal font-[number:var(--text-small-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-small-normal-font-size)] tracking-[var(--text-small-normal-letter-spacing)] leading-[var(--text-small-normal-line-height)] whitespace-nowrap [font-style:var(--text-small-normal-font-style)]">
              © 2024 Emergency Care App. All rights reserved.
            </p>

            {legalLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="w-fit mt-[-1.00px] font-text-small-link font-[number:var(--text-small-link-font-weight)] text-[#0c0a01] text-[length:var(--text-small-link-font-size)] tracking-[var(--text-small-link-letter-spacing)] leading-[var(--text-small-link-line-height)] underline whitespace-nowrap [font-style:var(--text-small-link-font-style)] hover:text-[#3b9ab8] transition-colors"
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
