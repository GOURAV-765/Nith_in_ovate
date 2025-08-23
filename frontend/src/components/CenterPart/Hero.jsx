import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { VscGithubInverted } from "react-icons/vsc";
import { SiLeetcode } from "react-icons/si";
import { IoDocumentAttach } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa";
import HoverPopupButton from "./HoverPopupButton";
import { useBackendStore } from "../../store/Backend";
import { useChatStore } from "../../store/ChatStore";
const Hero = () => {
  const {onlineUsers} = useChatStore();
  const {totalProfileViews} = useBackendStore();
  const shinyStyle =
    "bg-gradient-to-r from-rose-600 via-pink-400 to-fuchsia-300 bg-clip-text text-transparent animate-gradient";

  return (
    <div className="flex flex-col items-center gap-6 text-white relative w-full">
      <div className="absolute -top-2 -right-2 text-xs text-gray-200 text-right space-y-1  md:-top-4 md:right-0">
        <p className={`${shinyStyle} opacity-90`}> 
          • Unique Profile Visitors: <span className="font-bold text-md">{totalProfileViews}</span>
        </p>
        <p className={`${shinyStyle} opacity-90`}>
          • Online: <span className="font-semibold">{onlineUsers.length}</span>
        </p>
      </div>

      {/* Content wrapper */}
      <div className="flex flex-col md:flex-row w-full gap-8 items-start mt-7 md:mt-0">
        {/* Profile Image */}
        <div className="flex-shrink-0 mx-auto md:mx-0">
          <img
            src="./image.png"
            alt="Profile"
            className="rounded-[2rem] h-80 mr-10 w-64 shadow-xl object-cover border border-white/10"
          />
        </div>

        {/* About Section */}
        <div className="flex-1 space-y-4 mt-6 md:mt-10 max-w-xl">
          <div className="bg-gray-500/10 text-center backdrop-blur-sm text-lg font-bold text-white px-4 py-2 rounded-xl border-2 border-dashed border-gray-400/40">
            Who’s Behind the Code? 👨‍💻 It’s Me, Nithin
          </div>

          <div className="bg-gray-500/10 rounded-3xl px-4 py-2 border border-white border-opacity-10">
            <p className=" text-center text-xl font-semibold text-white px-4 py-2 rounded-full">
              Who am I?
            </p>

            <p className="text-lg font-nunito italic leading-relaxed mt-4 text-gray-200">
              <span className="font-extrabold">Hi, <br /></span>
              I’m <span className="font-bold text-white">KS Nithin</span>, a
              developer working with
              <span className="text-teal-400 font-semibold">
                {" "}
                MERN stack and blockchain technologies
              </span>
              . I enjoy building applications that are functional,
              user-friendly, and efficient, while always looking to improve my
              skills and explore new ideas.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:gap-16 gap-6 items-center mt-6">
        {/* Social Buttons */}
        <div className="flex gap-4 flex-wrap justify-center mb-4">
          <HoverPopupButton
            label="LinkedIn"
            img={"./linkedin.png"}
            icon={FaLinkedin}
            link="https://www.linkedin.com/in/k-s-nithin/"
          />
          <HoverPopupButton
            label="GitHub"
            img={"./github.png"}
            icon={VscGithubInverted}
            link="https://github.com/Nithin0620"
          />
          <HoverPopupButton
            label="LeetCode"
            img={"./leetcode.png"}
            icon={SiLeetcode}
            link="https://leetcode.com/u/Nithin0620/"
          />
          <HoverPopupButton
            label="Resume"
            img={"./resume.png"}
            icon={IoDocumentAttach}
            link="https://drive.google.com/file/d/15FJYliCns6APHqn04eofsJgyqJh_7DAZ/view"
          />
        </div>

        <div className="flex items-center gap-2 hover:translate-x-10 duration-500 cursor-pointer mb-4 text-gray-200 hover:text-white transition">
          <FaArrowRight className="animate-pulse" />
          <a href="#githubleetcode" className="font-medium">See My Learning's</a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
