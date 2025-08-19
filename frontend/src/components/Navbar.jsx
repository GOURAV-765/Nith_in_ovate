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

  return (
    <>
      <div
        className={`fixed top-5 left-1/2 group hover:gap-5 -translate-x-1/2 font-inter backdrop-blur-sm border border-white border-opacity-60 rounded-full transition-all duration-700 ease-in-out z-50
         ${
           scrolled
             ? "w-[90%] top-0 -translate-y-2 rounded-t-3xl rounded-b-3xl"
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
            className="h-10 my-[0.6rem] w-auto object-contain"
          />
        </div>

        <div
          className={`flex flex-row justify-center transition-all duration-500 ease-in-out text-white font-medium p-4
      ${scrolled ? "gap-12" : "gap-6"} hover:gap-12 hover:font-semibold`}
        >
          <a href="#home" className="cursor-pointer hover:text-cyan-200">Home</a>
          <a href="#skill" className="cursor-pointer hover:text-cyan-200">Skills</a>
          <a href="#project" className="cursor-pointer hover:text-cyan-200">Projects</a>
          <a href="#experience" className="cursor-pointer hover:text-cyan-200">Experience</a>
          <a href="#githubleetcode" className="cursor-pointer hover:text-cyan-200">Learning's</a>
          <a href="#contact" className="cursor-pointer hover:text-cyan-200">Contact</a>
        </div>
      </div>

      <div
        className={`fixed z-[9999] top-0 left-0 w-[100vw]   flex items-center justify-between px-6 py-4 backdrop-blur-md border-b border-white border-opacity-40  md:hidden`}
      >
        <img src="./Name.png" alt="Logo" className="h-8 w-auto object-contain" />

        <div className="z-[9999]">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-white ">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 ${menuOpen ? "pt-14" : ""}  h-[60vh] w-full bg-black/80 z-50 text-white flex flex-col items-center rounded-3xl justify-center gap-8 text-lg font-semibold transform transition-transform duration-700 ease-in-out md:hidden
        ${menuOpen ? "translate-y-0" : "-translate-y-full"}`}
      >
        {[{title:"Home",href:"home"}, {title:"Skills",href:"skill"}, {title:"Projects",href:"project"}, {title:"Experience",href:"experience"},{title:"Learning's",href:"githubleetcode"}, {title:"Contact",href:"contact"}].map(
          (item) => (
            <a
              href={`#${item.href}`}
              key={item.title}
              className="cursor-pointer hover:text-cyan-300 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {item.title}
            </a>
          )
        )}
      </div>
    </>
  );
};

export default Navbar;
