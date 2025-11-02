import React from "react";
import { Button } from "../../../../components/ui/button";
import { Separator } from "../../../../components/ui/separator";

const navigationLinks = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#" },
  { label: "Support", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Help", href: "#" },
];

const socialMediaIcons = [
  {
    name: "Facebook",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/facebook.svg",
    href: "#",
  },
  {
    name: "Instagram",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/instagram.svg",
    href: "#",
  },
  {
    name: "X",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/x.svg",
    href: "#",
  },
  {
    name: "Linked in",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/linkedin.svg",
    href: "#",
  },
  {
    name: "Youtube",
    src: "https://c.animaapp.com/mhhkajwb06OFta/img/youtube.svg",
    href: "#",
  },
];

const legalLinks = [
  { label: "Privacy policy", href: "#" },
  { label: "Terms of service", href: "#" },
  { label: "Cookie settings", href: "#" },
];

export const FooterWrapperSubsection = (): JSX.Element => {
  return (
    <footer className="flex flex-col items-center gap-20 px-16 py-20 w-full bg-[#ecf3fc] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
      <div className="flex flex-col max-w-screen-xl items-start gap-20 w-full">
        <div className="flex items-center gap-10 w-full">
          <div className="inline-flex items-center justify-center gap-2.5 p-2.5">
            <div className="w-fit [font-family:'Caveat',Helvetica] font-bold text-[#3b9ab8] text-4xl">
              Healthman
            </div>
          </div>

          <nav className="inline-flex items-start justify-center gap-8">
            {navigationLinks.map((link, index) => (
              <Button
                key={index}
                variant="link"
                asChild
                className="h-auto p-0 font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-[#0c0a01] text-[length:var(--text-small-semi-bold-font-size)] tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] [font-style:var(--text-small-semi-bold-font-style)] no-underline hover:underline transition-all"
              >
                <a href={link.href}>{link.label}</a>
              </Button>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3 flex-1">
            {socialMediaIcons.map((icon, index) => (
              <a
                key={index}
                href={icon.href}
                className="transition-opacity hover:opacity-70"
                aria-label={icon.name}
              >
                <img className="w-6 h-6" alt={icon.name} src={icon.src} />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-8 w-full">
          <Separator className="w-full" />

          <div className="inline-flex items-start gap-6">
            <div className="w-fit font-text-small-normal font-[number:var(--text-small-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-small-normal-font-size)] tracking-[var(--text-small-normal-letter-spacing)] leading-[var(--text-small-normal-line-height)] whitespace-nowrap [font-style:var(--text-small-normal-font-style)]">
              © 2024 Emergency Care App. All rights reserved.
            </div>

            {legalLinks.map((link, index) => (
              <Button
                key={index}
                variant="link"
                asChild
                className="h-auto p-0 font-text-small-link font-[number:var(--text-small-link-font-weight)] text-[#0c0a01] text-[length:var(--text-small-link-font-size)] tracking-[var(--text-small-link-letter-spacing)] leading-[var(--text-small-link-line-height)] [font-style:var(--text-small-link-font-style)] underline hover:no-underline transition-all"
              >
                <a href={link.href}>{link.label}</a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
