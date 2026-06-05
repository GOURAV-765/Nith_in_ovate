import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { VscGithubInverted } from "react-icons/vsc";
import { SiLeetcode } from "react-icons/si";
import { IoDocumentAttach } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa";
import HoverPopupButton from "./HoverPopupButton";
import TiltCard from "../TiltCard";
import DecryptedText from "../DecryptedText";
import HeroPlanet from "./HeroPlanet";
import { useBackendStore } from "../../store/Backend";
import { useChatStore } from "../../store/ChatStore";

const Hero = () => {
  const { onlineUsers } = useChatStore();
  const { totalProfileViews } = useBackendStore();
  
  const shinyStyle =
    "bg-gradient-to-r from-fuchsia-500 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-gradient";

  return (
    <div className="flex flex-col items-center gap-6 text-white relative w-full font-sans overflow-hidden">
      
      {/* Spaceship Flyby Jet */}
      <div className="spaceship-flyby">
        <svg viewBox="0 0 24 24" className="text-cyan-400 fill-current w-7 h-7 filter drop-shadow-[0_0_8px_#22d3ee] transform rotate-[75deg]">
          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5L21 16z" />
        </svg>
      </div>

      <div className="absolute -top-2 -right-2 text-xs text-gray-400 text-right space-y-1 md:-top-4 md:right-0">
        <p className={`${shinyStyle} opacity-90 font-mono`}> 
          • Unique Profile Visitors: <span className="font-bold text-md text-cyan-300">{totalProfileViews}</span>
        </p>
        <p className={`${shinyStyle} opacity-90 font-mono`}>
          • Online: <span className="font-semibold text-fuchsia-300">{onlineUsers.length}</span>
        </p>
      </div>

      {/* Content wrapper */}
      <div className="flex flex-col md:flex-row w-full gap-8 items-center mt-7 md:mt-0 justify-between">
        
        {/* Profile Image with 3D Tilt */}
        <div className="flex-shrink-0 mx-auto md:mx-0">
          <TiltCard maxTilt={10} scale={1.03}>
            <img
              src="./image.png"
              alt="Profile"
              className="rounded-[2rem] h-80 mr-10 w-64 shadow-2xl object-cover border border-purple-500/10 hover:border-cyan-400/30 transition-all duration-300"
            />
          </TiltCard>
        </div>

        {/* About Section (Futuristic Command Terminal Dashboard) */}
        <div className="flex-1 space-y-4 mt-6 md:mt-10 max-w-xl w-full">
          <div className="bg-purple-950/10 text-center backdrop-blur-sm text-lg font-bold text-white px-4 py-2 rounded-xl border border-dashed border-purple-500/20 shadow-[0_0_15px_rgba(167,139,250,0.05)] cursor-default">
            <DecryptedText text="Who’s Behind the Code? 👨‍💻 It’s Me, Nithin" duration={3500} />
          </div>

          <div className="bg-slate-950/45 backdrop-blur-md rounded-2xl p-6 border border-purple-500/20 relative shadow-[0_0_25px_rgba(167,139,250,0.06)] group">
            {/* Cyber Brackets */}
            <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-cyan-400/40 rounded-tl" />
            <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-cyan-400/40 rounded-tr" />
            <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-cyan-400/40 rounded-bl" />
            <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-cyan-400/40 rounded-br" />

            {/* Terminal Header Bar */}
            <div className="flex items-center justify-between border-b border-purple-500/10 pb-3 mb-4 text-[10px] font-mono text-cyan-400/70">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500/60" />
                <span className="w-2 h-2 rounded-full bg-yellow-500/60" />
                <span className="w-2 h-2 rounded-full bg-green-500/60" />
              </div>
              <div className="tracking-widest uppercase text-[8px] font-bold">
                SESSION: LOGGED_IN // NET_STATE: SECURE
              </div>
            </div>

            <p className="text-center text-xl font-semibold text-cyan-300 px-4 py-2 rounded-full cyan-glow-text cursor-default font-mono">
              <DecryptedText text="Who am I?" />
            </p>

            <p className="text-sm md:text-base font-mono leading-relaxed mt-4 text-gray-300 font-medium">
              <span className="text-purple-400 font-extrabold">visitor@ksnithin:~$ </span>
              I’m <span className="font-bold text-white"><DecryptedText text="KS Nithin" hoverTrigger={true} /></span>, a
              developer working with
              <span className="text-cyan-300 font-semibold cyan-glow-text">
                {" "}
                MERN stack and blockchain technologies
              </span>
              . I enjoy building applications that are functional,
              user-friendly, and efficient, while always looking to improve my
              skills and explore new ideas.
              <span className="inline-block w-2 h-4 ml-1.5 bg-cyan-400 animate-[pulse_1s_infinite] align-middle" />
            </p>
          </div>
        </div>

        {/* Cinematic Interactive Rotating Planet (Desktop only to avoid clutter) */}
        <div className="hidden lg:flex flex-col items-center gap-2 pr-2 select-none">
          <HeroPlanet />
          <span className="text-[8.5px] text-purple-400/80 font-mono tracking-widest uppercase mt-[-10px] filter drop-shadow-[0_0_2px_rgba(167,139,250,0.5)]">
            Cosmic Core STN-X
          </span>
        </div>

      </div>

      <div className="flex flex-col md:flex-row md:gap-16 gap-6 items-center mt-6 w-full justify-center">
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

        <div 
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById("githubleetcode");
            if (el) {
              window.dispatchEvent(new CustomEvent("warp-start"));
              setTimeout(() => {
                el.scrollIntoView({ behavior: "smooth" });
              }, 450);
              setTimeout(() => {
                window.dispatchEvent(new CustomEvent("warp-end"));
              }, 1250);
            }
          }}
          className="flex items-center gap-2 hover:translate-x-3 duration-300 cursor-pointer mb-4 text-gray-300 hover:text-cyan-300 transition-all font-mono text-sm"
        >
          <FaArrowRight className="animate-pulse text-cyan-400" />
          <span className="font-medium">See My Learning's</span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
