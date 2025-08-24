import React, { useRef, useState } from "react";
import Hero from "./CenterPart/Hero";
import Skill from "./CenterPart/Skill";
import { BotMessageSquare, MessagesSquare, Plus } from "lucide-react";
import Projects from "./CenterPart/Projects";
import Experience from "./CenterPart/Experience";
import GithubLeetcode from "./CenterPart/GithubLeetcode";
import Contact from "./CenterPart/Contact";
import AIchat from "./CenterPart/AIchat";
import Chat from "./CenterPart/Chat"
const CenterPart = () => {
  const skill = useRef();
  const [openMenu, setOpenMenu] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="w-full flex md:mx-[12%] mx-[1%] justify-center items-center min-h-screen relative">
      <div className="sm:w-[75%] w-[96vw] sm:ml-0 mx-auto min-h-screen z-10 my-20 rounded-[2rem] bg-black bg-opacity-80 shadow-2xl flex flex-col gap-6 md:p-10 p-5 border border-yellow-50 border-opacity-50">
        <div id="home" className="rounded-2xl shadow-lg">
          <Hero />
        </div>

        <div className="w-full h-1 relative my-8">
          <div className="absolute inset-0 mx-auto h-1 w-full max-w-full bg-gradient-to-r from-transparent via-white/100 to-transparent"></div>
        </div>

        <div id="skill" ref={skill}>
          <Skill />
        </div>

        <div className="w-full h-1 relative my-8">
          <div className="absolute inset-0 mx-auto h-1 w-full max-w-full bg-gradient-to-r from-transparent via-white/100 to-transparent"></div>
        </div>

        <div id="project">
          <Projects />
        </div>

        <div className="w-full h-1 relative my-8">
          <div className="absolute inset-0 mx-auto h-1 w-full max-w-full bg-gradient-to-r from-transparent via-white/100 to-transparent"></div>
        </div>

        <div id="experience">
          <Experience />
        </div>

        <div className="w-full h-1 relative my-8">
          <div className="absolute inset-0 mx-auto h-1 w-full max-w-full bg-gradient-to-r from-transparent via-white/100 to-transparent"></div>
        </div>

        <div id="githubleetcode">
          <GithubLeetcode />
        </div>

        <div className="w-full h-1 relative my-8">
          <div className="absolute inset-0 mx-auto h-1 w-full max-w-full bg-gradient-to-r from-transparent via-white/100 to-transparent"></div>
        </div>

        <div id="contact">
          <Contact />
        </div>
      </div>

      {showChat && (
        <div className={`fixed ${showChat ? "translate-y-0" : "translate-y-[85vh]"} transition-all duration-500 bottom-20 right-20 z-50`}>
          <AIchat showChat={showChat} setShowChat={setShowChat}/>
        </div>
      )}
      {showMessage && (
        <div className={`fixed ${showMessage ? "translate-y-0" : "translate-y-[85vh]"} transition-all duration-500 bottom-20 right-20 z-50`}>
          <Chat showMessage={showMessage} setShowMessage={setShowMessage}/>
        </div>
      )}

      <div className="fixed bottom-6 right-6 hidden sm:flex items-center flex-col gap-3 bg-black bg-opacity-30 border border-yellow-200 border-opacity-20 p-2 rounded-lg text-3xl text-white">
        <div
          onClick={() => setShowChat(!showChat)}
          className="h-10 w-10 hover:scale-110 group transition-all duration-300 ease-in-out flex items-center justify-center bg-gray-800 rounded-md shadow-lg cursor-pointer"
          >
          <BotMessageSquare />
          <span className="absolute right-full mr-3 -translate-y-2 z-50 hidden group-hover:block bg-black text-white text-sm px-3 py-1 rounded-md shadow-lg whitespace-nowrap">
            <p>Ask</p>
            <p>to my AI</p>
          </span>
        </div>
        <div  onClick={() => setShowMessage(!showMessage)} className="h-10 w-10 hover:scale-110 group transition-all duration-300 ease-in-out flex items-center justify-center bg-gray-800 rounded-md shadow-lg cursor-pointer">
          <MessagesSquare />
          <span className="absolute right-full mr-3 -translate-y-1 z-[9999] hidden group-hover:block bg-black text-white text-sm px-3 py-1 rounded-md shadow-lg">
            Message Me!
          </span>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-50 sm:hidden">
        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="h-12 w-12 flex items-center justify-center rounded-full bg-cyan-700 text-white shadow-lg active:scale-95 transition"
        >
          <Plus
            className={`transition-transform duration-300 ${
              openMenu ? "rotate-45" : "rotate-0"
            }`}
          />
        </button>

        {openMenu && (
          <div className="absolute z-40 bottom-14 right-0 flex flex-col gap-3 bg-black bg-opacity-80 border border-yellow-200 border-opacity-20 p-3 rounded-xl shadow-lg">
            <div
              onClick={() => { 
                  setShowChat(!showChat);
                 setOpenMenu(!openMenu);}  }
              className="h-10 w-10 flex items-center justify-center bg-gray-800 rounded-md shadow-lg text-white cursor-pointer"
            >
              <BotMessageSquare />
            </div>
            <div onClick={()=>{setShowMessage(!showMessage) ;
               setOpenMenu(!openMenu);}} className="h-10 w-10 flex items-center justify-center bg-gray-800 rounded-md shadow-lg text-white">
              <MessagesSquare />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CenterPart;
