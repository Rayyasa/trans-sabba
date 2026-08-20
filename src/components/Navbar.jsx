"use client";
import React, { useState } from "react";

const MENU_ITEMS = [
  { label: "Home" },
  { label: "About Us" },
  { label: "Our Story" },
  { label: "Services" },
  { label: "Our Clients" },
  { label: "Organization" },
  { label: "Marketing Plan" },
];

export default function Navbar({
  initialActive = "Home",
  onNavigate,
  logoSrc = "/logo.png",
  logoAlt = "TSG Logo",
}) {
  const [active, setActive] = useState(initialActive);

  const handleClick = (label) => {
    setActive(label);
    if (onNavigate) onNavigate(label);
  };

  return (
    <div className="w-full bg-white max-w-screen flex items-center justify-center border-b border-gray-200 fixed top-0 inset-x-0 z-50">
      <div className=" mx-auto flex items-center h-17 px-4 gap-4 justify-center">
        {/* Logo */}
        <div className="flex items-center shrink-0 pr-4">
          <img
            src={logoSrc}
            alt={logoAlt}
            className="h-11 w-auto object-contain"
          />
        </div>

        {/* Menu — static, no scroll */}
        <nav className="flex items-center flex-1">
          {MENU_ITEMS.map(({ label }) => {
            const isActive = label === active;
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleClick(label)}
                className={[
                  "whitespace-nowrap px-5 h-17 text-sm text-inter font-medium transition-colors duration-200 ",
                  isActive ? "text-amber-500 " : "text-black",
                  ,
                ].join(" ")}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* Contact Us */}
        <button
          type="button"
          className="shrink-0 px-6 py-2.5 rounded-full text-sm font-semibold btn-text text-[#0C3153] bg-linear-to-b from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-sm transition-colors"
        >
          Contact Us
        </button>
      </div>
    </div>
  );
}
