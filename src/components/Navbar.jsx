import React, { useEffect, useState } from "react";
import { navLinks } from "../constants";
import { menu, close } from "../assets";
import { useLang } from "../i18n";

// Glass pill navigation: brand pill, centered section pill with an
// IntersectionObserver-driven active state, language + contact pill.
const Navbar = () => {
  const { t, toggle } = useLang();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // The id lives on an anchor span inside each <section>; observe the
    // section itself and map it back to its nav id.
    const sections = navLinks
      .map((nav) => {
        const anchor = document.getElementById(nav.id);
        return anchor ? { id: nav.id, el: anchor.parentElement || anchor } : null;
      })
      .filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return undefined;
    const idByEl = new Map(sections.map((s) => [s.el, s.id]));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(idByEl.get(entry.target) || "");
        });
      },
      // A section counts as active when it crosses the upper-middle band.
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s.el));
    const onScroll = () => {
      if (window.scrollY < 240) setActive("");
      // Last section may never reach the band on short viewports.
      else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80)
        setActive(navLinks[navLinks.length - 1].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const linkCls = (id) =>
    `px-4 py-2 rounded-full text-[15px] font-medium transition-colors ${
      active === id
        ? "bg-[#e0b45c] text-[#04101f] font-bold"
        : "text-secondary hover:text-white hover:bg-white/10"
    }`;

  return (
    <nav className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-4">
      <div className="max-w-7xl mx-auto flex items-start justify-between gap-3">
        <a
          href="#"
          className="glass-pill flex items-center gap-2 ps-3 pe-4 py-2 rounded-full shrink-0"
          onClick={(e) => {
            e.preventDefault();
            setActive("");
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <svg width="48" height="48" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" aria-hidden="true">
            <path d="M15 95 V25 L60 70 L105 25 V95" stroke="#38d6e8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
          <span className="text-white text-[16px] font-bold leading-none">
            Mohannad
            <span className="hidden lg:block text-secondary text-[11px] font-medium mt-1">{t.brandRole}</span>
          </span>
        </a>

        <ul className="glass-pill list-none hidden md:flex flex-row items-center gap-1 p-1.5 rounded-full">
          {navLinks.map((nav) => (
            <li key={nav.id}>
              <a href={`#${nav.id}`} className={linkCls(nav.id)} aria-current={active === nav.id ? "true" : undefined}>
                {t.nav[nav.key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={toggle}
            className="glass-pill text-white rounded-full px-4 py-2.5 text-[14px] font-semibold hover:border-[#e0b45c]/70"
          >
            {t.langBtn}
          </button>
          <a
            href="#contact"
            className="hidden sm:inline-block bg-[#e0b45c] hover:bg-[#c99a3f] text-[#04101f] font-bold rounded-full px-5 py-2.5 text-[14px]"
          >
            {t.ctaContact}
          </a>
          <button
            className="glass-pill md:hidden rounded-full p-2.5"
            aria-label={t.menuAlt}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <img src={open ? close : menu} alt="" className="w-[22px] h-[22px] object-contain" />
          </button>
        </div>
      </div>

      {open && (
        <div className="glass-pill md:hidden max-w-7xl mx-auto mt-2 rounded-3xl p-3">
          <ul className="list-none flex flex-col gap-1">
            {navLinks.map((nav) => (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  className={`block ${linkCls(nav.id)}`}
                  onClick={() => {
                    setOpen(false);
                    setActive(nav.id);
                  }}
                >
                  {t.nav[nav.key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
