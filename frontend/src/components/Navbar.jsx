import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react"; // hamburger & close icons

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);

    const el = document.getElementById(targetId);
    if (!el) return;

    // Dispatch custom warp events
    window.dispatchEvent(new CustomEvent("warp-start"));

    // Scroll to target during peak warp transition
    setTimeout(() => {
      el.scrollIntoView({ behavior: "smooth" });
    }, 450);

    // End warp sequence
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent("warp-end"));
    }, 1250);
  };

  const navItems = [
    { title: "Home", href: "home" },
    { title: "Skills", href: "skill" },
    { title: "Projects", href: "project" },
    { title: "Experience", href: "experience" },
    { title: "Learning's", href: "githubleetcode" },
    { title: "Contact", href: "contact" }
  ];

  return (
    <>
      <div
        className={`fixed top-5 left-1/2 group hover:gap-5 -translate-x-1/2 font-inter backdrop-blur-md border border-purple-500 border-opacity-20 bg-slate-950/45 rounded-full transition-all duration-700 ease-in-out z-50
         ${
           scrolled
             ? "w-[90%] top-0 -translate-y-2 rounded-t-3xl rounded-b-3xl border-opacity-30"
             : "w-[50%]"
         }
         hover:w-[90%] hover:top-3 hover:rounded-t-3xl hover:rounded-b-3xl hidden md:block`}
      >
        <div
          className={`absolute left-10 items-center h-full transition-all duration-700 ease-in-out
          ${
            scrolled
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100 group-hover:duration-700 group-hover:ease-in-out"
          }`}
        >
          <img
            src="./Name.png"
            alt="Logo"
            className="h-10 my-[0.6rem] w-auto object-contain brightness-110 filter drop-shadow-[0_0_4px_rgba(167,139,250,0.4)]"
          />
        </div>

        <div
          className={`flex flex-row justify-center transition-all duration-500 ease-in-out text-white font-medium p-4
      ${scrolled ? "gap-12" : "gap-6"} hover:gap-12 hover:font-semibold`}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={`#${item.href}`}
              onClick={(e) => handleNavClick(e, item.href)}
              className="cursor-pointer hover:text-cyan-300 hover:scale-105 duration-200 transition-all uppercase text-[11px] tracking-wider font-semibold"
            >
              {item.title}
            </a>
          ))}
        </div>
      </div>

      <div
        className={`fixed z-[9999] top-0 left-0 w-[100vw] flex items-center justify-between px-6 py-4 backdrop-blur-md border-b border-purple-500 border-opacity-20 bg-slate-950/70 md:hidden`}
      >
        <img src="./Name.png" alt="Logo" className="h-8 w-auto object-contain brightness-110" />

        <div className="z-[9999]">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-white focus:outline-none">
            {menuOpen ? <X size={28} className="text-cyan-300" /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 ${menuOpen ? "pt-14" : ""} h-[60vh] w-full bg-slate-950/95 border-b border-purple-500 border-opacity-30 z-50 text-white flex flex-col items-center rounded-3xl justify-center gap-8 text-lg font-semibold transform transition-transform duration-700 ease-in-out md:hidden
        ${menuOpen ? "translate-y-0" : "-translate-y-full"}`}
      >
        {navItems.map((item) => (
          <a
            href={`#${item.href}`}
            key={item.href}
            className="cursor-pointer hover:text-cyan-300 transition-colors uppercase"
            onClick={(e) => handleNavClick(e, item.href)}
          >
            {item.title}
          </a>
        ))}
      </div>
    </>
  );
};

export default Navbar;
