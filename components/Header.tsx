"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/lib/profile";

const links = [
  ["Work", "work"], ["Experience", "experience"], ["Skills", "skills"], ["About", "about"], ["Contact", "contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Mark the section crossing the middle of the screen as current.
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-45% 0px -54% 0px" });
    for (const id of ["home", ...links.map(([, id]) => id)]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link href="/#home" className="brand" aria-label="Masud Rana, home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">MR</span>
          <span>Masud Rana</span>
        </Link>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="main-navigation" className={open ? "navigation is-open" : "navigation"} aria-label="Main navigation">
          {links.map(([label, id]) => (
            <Link key={id} href={`/#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a className="nav-resume" href={profile.resume} download>Download CV</a>
        </nav>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  );
}
