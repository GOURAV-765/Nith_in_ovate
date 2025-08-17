import React from 'react'
import Hero from './CenterPart/Hero'

const CenterPart = () => {
  return (
    <div className="w-full flex justify-center items-center min-h-screen">
      {/* Center Rounded Container */}
     <div className="w-[75%] min-h-screen z-20 my-20 rounded-[2rem] bg-black bg-opacity-80  shadow-2xl flex flex-col gap-6 p-10 border border-yellow-50 border-opacity-50 ">


        
        {/* Hero Section */}
        <div className=" rounded-2xl shadow-lg">
          <Hero />
        </div>

      </div>
    </div>
  )
}

export default CenterPart
