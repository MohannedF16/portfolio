import React, { useEffect, useState } from "react";
import { styles } from "../styles";
import { navLinks } from "../constants";
import { menu, close } from "../assets";
import { useLang } from "../i18n";

const Navbar = () => {
  const { t, toggle } = useLang();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 ${scrolled ? "bg-primary" : "bg-transparent"}`}>
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <a href="#" className="flex items-center gap-2" onClick={(e) => { e.preventDefault(); setActive(""); window.scrollTo(0, 0); }}>
          <svg width="48" height="48" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" aria-hidden="true">
            <path d="M15 95 V25 L60 70 L105 25 V95" stroke="#00eaff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
          <p className="text-white text-[18px] font-bold cursor-pointer flex">
            Mohannad&nbsp;<span className="sm:block hidden">| {t.brandRole}</span>
          </p>
        </a>
        <ul className="list-none hidden sm:flex flex-row gap-8 items-center">
          {navLinks.map((nav) => (
            <li key={nav.id} className={`${active === nav.id ? "text-white" : "text-secondary"} hover:text-white text-[17px] font-medium cursor-pointer`} onClick={() => setActive(nav.id)}>
              <a href={`#${nav.id}`}>{t.nav[nav.key]}</a>
            </li>
          ))}
          <li>
            <button onClick={toggle} className="border border-[#e0b45c] text-white rounded-lg px-3 py-1 text-[15px] font-semibold hover:bg-[#e0b45c]/20">
              {t.langBtn}
            </button>
          </li>
        </ul>
        <div className="sm:hidden flex flex-1 justify-end items-center gap-4">
          <button onClick={toggle} className="border border-[#e0b45c] text-white rounded-lg px-3 py-1 text-[14px] font-semibold">
            {t.langBtn}
          </button>
          <img src={open ? close : menu} alt={t.menuAlt} className="w-[28px] h-[28px] object-contain cursor-pointer" onClick={() => setOpen(!open)} />
          <div className={`${!open ? "hidden" : "flex"} p-6 black-gradient absolute top-20 end-0 mx-4 my-2 min-w-[160px] z-10 rounded-xl`}>
            <ul className="list-none flex justify-end items-start flex-1 flex-col gap-4">
              {navLinks.map((nav) => (
                <li key={nav.id} className="font-medium cursor-pointer text-[16px] text-secondary hover:text-white" onClick={() => { setOpen(false); setActive(nav.id); }}>
                  <a href={`#${nav.id}`}>{t.nav[nav.key]}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
