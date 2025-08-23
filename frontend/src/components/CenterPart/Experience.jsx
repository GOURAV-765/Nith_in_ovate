import React from 'react';

const Experience = () => {
  return (
    <div className="p-0 md:px-3">
      
      <div className="relative w-full flex items-center justify-center  border-gradient-to-r from-transparent via-black/80 to-transparent mb-6 py-2">
        <h1 className="md:text-3xl text-xl md:font-semibold font-medium text-white relative z-10">
          Experience/Leadership
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r border-gradient-to-r from-transparent via-slate-900/80 to-transparent pointer-events-none" />
      </div>

      
      <div className="flex flex-col gap-6">
        
        <div className="flex flex-col md:flex-row bg-black/40 border border-gray-700 rounded-2xl p-6 gap-4 md:gap-6">
          <div className="flex-shrink-0">
            <img 
              src="./images/msc.png" 
              alt="MSC" 
              className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover"
            />
          </div>
          <div className="flex-1 relative">
            <div className="absolute md:top-0 -top-4 right-0 text-sm md:text-base text-purple-400 font-medium">
              July 2025 – Present
            </div>
            <h1 className="text-cyan-400 text-xl md:text-2xl font-semibold mb-1">Microsoft Student Chapter – MSIT</h1>
            <h3 className="text-pink-400 text-md md:text-lg mb-2">Deputy Head, Web Development Department</h3>
            <p className="text-gray-200 text-sm md:text-base space-y-1">
              • Coordinate with the web team to develop and maintain event pages and chapter websites.<br />
              • Mentor junior developers for career selection, assist with debugging.<br />
              • Track team progress and support members with development and documentation.<br />
              • Plan tasks collaboratively with the core team in alignment with chapter goals.
            </p>
          </div>
        </div>

       
        <div className="flex flex-col md:flex-row bg-black/40 border border-gray-700 rounded-2xl p-6 shadow-md gap-4 md:gap-6">
          <div className="flex-shrink-0">
            <img 
              src="https://media.licdn.com/dms/image/v2/D4D22AQEgoOgI2w_4Dg/feedshare-shrink_2048_1536/B4DZUx_kSHGkAw-/0/1740300502910?e=1758758400&v=beta&t=yv0pDdSnEnyHiGqy5wHEHMQD4EALuzEjrDfy1KGyp7E" 
              alt="Hackathon" 
              className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover"
            />
          </div>
          <div className="flex-1 relative">
            <div className="absolute md:top-0 -top-4 right-0 text-sm md:text-base text-purple-400 font-medium">
              2024 – Present
            </div>
            <h1 className="text-cyan-400 text-xl md:text-2xl font-semibold mb-1">Hackathon Participant</h1>
            <h3 className="text-pink-400 text-md md:text-lg mb-2">Various National and College-level Hackathons</h3>
            <p className="text-gray-200 text-sm md:text-base space-y-1">
              • Participated in 5+ hackathons, including Code for Bharat, Code Kshetra, and institute-level tech fests.<br />
              • Worked on real-world challenges in domains such as education, productivity, and AI using the MERN stack and blockchain tools.<br />
              • Handled backend integration and collaborative development under tight time constraints, contributing to idea pitching and demo presentation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
