"use client";
import { useState } from "react";
import { profile } from "@/lib/profile";

const links = [
  ["Work", "#work"], ["Experience", "#experience"], ["About", "#about"], ["Contact", "#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a href="#home" className="brand" aria-label="Masud Rana, home" onClick={() => setOpen(false)}>
          <span className="brand-mark">mr<span>.</span></span>
          <span className="brand-name">MASUD RANA</span>
        </a>
        <button className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          <span>{open ? "Close" : "Menu"}</span><span aria-hidden="true">{open ? "×" : "≡"}</span>
        </button>
        <nav id="main-navigation" className={open ? "navigation is-open" : "navigation"} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-resume" href={profile.resume} download>Download CV <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  );
}
