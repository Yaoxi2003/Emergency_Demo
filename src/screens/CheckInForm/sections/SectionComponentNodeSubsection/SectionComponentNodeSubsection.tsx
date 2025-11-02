import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
  YoutubeIcon,
} from "lucide-react";
import React from "react";
import { Separator } from "../../../../components/ui/separator";

const navigationItems = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#" },
  { label: "Support", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Help", href: "#" },
];

const socialLinks = [
  { icon: FacebookIcon, alt: "Facebook", href: "#" },
  { icon: InstagramIcon, alt: "Instagram", href: "#" },
  { icon: TwitterIcon, alt: "X", href: "#" },
  { icon: LinkedinIcon, alt: "LinkedIn", href: "#" },
  { icon: YoutubeIcon, alt: "Youtube", href: "#" },
];

const footerLinks = [
  { label: "Privacy policy", href: "#" },
  { label: "Terms of service", href: "#" },
  { label: "Cookie settings", href: "#" },
];

export const SectionComponentNodeSubsection = (): JSX.Element => {
  return (
    <footer className="flex flex-col items-center gap-20 px-16 py-20 w-full bg-[#ecf3fc] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
      <div className="flex flex-col items-start max-w-screen-xl gap-20 w-full">
        <nav className="flex items-center gap-10 w-full">
          <div className="inline-flex items-center justify-center gap-2.5 p-2.5">
            <h2 className="w-fit mt-[-1.00px] [font-family:'Caveat',Helvetica] font-bold text-[#3b9ab8] text-4xl tracking-[0] leading-[normal]">
              Healthman
            </h2>
          </div>

          <ul className="inline-flex items-start justify-center gap-8">
            {navigationItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className="w-fit mt-[-1.00px] font-text-small-semi-bold font-[number:var(--text-small-semi-bold-font-weight)] text-[#0c0a01] text-[length:var(--text-small-semi-bold-font-size)] tracking-[var(--text-small-semi-bold-letter-spacing)] leading-[var(--text-small-semi-bold-line-height)] whitespace-nowrap [font-style:var(--text-small-semi-bold-font-style)] transition-colors hover:text-[#3b9ab8]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-3 flex-1">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  className="w-6 h-6 text-[#0c0a01] transition-colors hover:text-[#3b9ab8]"
                  aria-label={social.alt}
                >
                  <IconComponent className="w-6 h-6" />
                </a>
              );
            })}
          </div>
        </nav>

        <div className="flex flex-col items-center gap-8 w-full">
          <Separator className="w-full" />

          <div className="inline-flex items-start gap-6">
            <p className="w-fit mt-[-1.00px] font-text-small-normal font-[number:var(--text-small-normal-font-weight)] text-[#0c0a01] text-[length:var(--text-small-normal-font-size)] tracking-[var(--text-small-normal-letter-spacing)] leading-[var(--text-small-normal-line-height)] whitespace-nowrap [font-style:var(--text-small-normal-font-style)]">
              © 2024 Emergency Care App. All rights reserved.
            </p>

            {footerLinks.map((link, index) => (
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
  );
};
