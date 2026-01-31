import React from "react";

export default function Footer() {
  const footerLinks = [
    {
      title: "Platform",
      links: [
        { name: "Features", href: "#" },
        { name: "Security", href: "#" },
        { name: "Enterprise", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "About", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Contact", href: "#" },
      ],
    },
    {
      title: "Connect",
      links: [
        { name: "Twitter", href: "#" },
        { name: "LinkedIn", href: "#" },
        { name: "GitHub", href: "#" },
      ],
    },
  ];

  return (
    <footer className="bg-white py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        {/* Brand and Description */}
        <div className="max-w-xs space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-obsidian rounded-sm" />
            <span className="font-bold text-sm tracking-tight text-obsidian uppercase">
              RankORank
            </span>
          </div>
          <p className="text-xs text-subtle leading-relaxed">
            Designed for the rigorous demands of modern enterprise strategy. San
            Francisco, CA.
          </p>
          <div className="text-[10px] text-border">© 2026 RankORank Inc.</div>
        </div>

        {/* Navigation Links */}
        <div className="flex gap-16 flex-wrap">
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4 min-w-[100px]">
              <h4 className="text-xs font-bold text-obsidian">
                {section.title}
              </h4>
              <ul className="space-y-2 text-xs text-subtle">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="hover:text-obsidian transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
