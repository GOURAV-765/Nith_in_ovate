import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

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
    <div
      className={`fixed top-5 left-1/2 group hover:gap-5 -translate-x-1/2 w-[40%] font-inter backdrop-blur-sm border border-white border-opacity-60 rounded-full transition-all duration-700 ease-in-out z-50
         ${
            scrolled
            ? "w-[90%] top-0 -translate-y-2 rounded-t-3xl rounded-b-3xl"
            : "w-[50%]"
         }
         hover:w-[90%] hover:top-3 hover:rounded-t-3xl hover:rounded-b-3xl`}
      >
        <div
          className={`absolute left-10  items-center h-full transition-all duration-700 ease-in-out
          ${scrolled ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-hover:duration-700 group-hover:ease-in-out"}`}
        >
          <img
            src="./Name.png"
            alt="Logo"
            className="h-10 my-[0.6rem] w-auto object-contain"
          />
        </div>

      {/* Nav items */}
      <div
        className={`flex flex-row justify-center transition-all duration-500 ease-in-out text-white font-medium p-4
      ${scrolled ? "gap-12" : "gap-6"} hover:gap-12 hover:font-semibold`}
      >
        <div className="cursor-pointer hover:text-cyan-200">Home</div>
        <div className="cursor-pointer hover:text-cyan-200">Skills</div>
        <div className="cursor-pointer hover:text-cyan-200">Projects</div>
        <div className="cursor-pointer hover:text-cyan-200">Experience</div>
        <div className="cursor-pointer hover:text-cyan-200">Learning's</div>
        <div className="cursor-pointer hover:text-cyan-200">Contact</div>
      </div>
    </div>
  );
};

export default Navbar;
