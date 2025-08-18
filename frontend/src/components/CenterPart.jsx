import React, { useRef } from 'react'
import Hero from './CenterPart/Hero'
import Skill from './CenterPart/Skill'
import { BotMessageSquare } from 'lucide-react';
import { MessagesSquare } from 'lucide-react';
import Projects from "./CenterPart/Projects"

const CenterPart = () => {
  const skill = useRef();

  return (
    <div className="w-full flex justify-center items-center min-h-screen">
      {/* Center Rounded Container */}
     <div className="w-[75%] min-h-screen z-20 my-20 rounded-[2rem] bg-black bg-opacity-80  shadow-2xl flex flex-col gap-6 p-10 border border-yellow-50 border-opacity-50 ">
        
        <div className=" rounded-2xl shadow-lg">
          <Hero />
        </div>

        <div className="w-full h-1 relative my-8">
          <div className="absolute inset-0 mx-auto h-1 w-full max-w-full bg-gradient-to-r from-transparent via-white/100 to-transparent"></div>
        </div>

        <div ref={skill}>
          <Skill/>
        </div>

        <div className="w-full h-1 relative my-8">
          <div className="absolute inset-0 mx-auto h-1 w-full max-w-full bg-gradient-to-r from-transparent via-white/100 to-transparent"></div>
        </div>

        <div>
          <Projects/>
        </div>


      </div>
      <div className="fixed bottom-6 right-6  flex items-center flex-col gap-3  bg-black bg-opacity-30 border border-yellow-200 border-opacity-20 p-2 rounded-lg text-3xl text-white">
        <div  className="h-10 w-10 hover:scale-110 group transition-all duration-300 ease-in-out flex items-center justify-center bg-gray-800 rounded-md shadow-lg cursor-pointer">
          <BotMessageSquare />
          <span className="absolute right-full mr-3 -translate-y-2 z-50 hidden group-hover:block bg-black text-white text-sm px-3 py-1 rounded-md shadow-lg whitespace-nowrap">
            <p>Ask</p> 
            <p>to my AI</p>
          </span>
        </div>
        <div className="h-10 w-10 hover:scale-110 group transition-all duration-300 ease-in-out flex items-center justify-center bg-gray-800 rounded-md shadow-lg cursor-pointer">
          <MessagesSquare />
          <span className="absolute right-full mr-3  -translate-y-1 z-[9999] hidden group-hover:block bg-black text-white text-sm px-3 py-1 rounded-md shadow-lg ">
            Message Me!
          </span>
        </div>
      </div>

    </div>
  )
}

export default CenterPart
