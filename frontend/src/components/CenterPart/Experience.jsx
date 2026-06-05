import React from 'react';
import TiltCard from "../TiltCard";
import DecryptedText from "../DecryptedText";

const Experience = () => {
  return (
    <div className="p-0 md:px-3">
      {/* Experience Header */}
      <div className="relative w-full flex items-center justify-center mb-6 py-2">
        <h1 className="md:text-3xl text-xl md:font-semibold font-medium text-white relative z-10 cyan-glow-text cursor-default">
          <DecryptedText text="Experience/Leadership" />
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-950/20 to-transparent pointer-events-none" />
      </div>

      <div className="flex flex-col gap-6">
        {/* MSC Experience */}
        <TiltCard maxTilt={4} scale={1.015}>
          <div className="flex flex-col md:flex-row premium-card rounded-2xl p-6 gap-4 md:gap-6 bg-slate-950/20 transition-all duration-300">
            <div className="flex-shrink-0 mx-auto md:mx-0">
              <img 
                src="./images/msc.png" 
                alt="MSC" 
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border border-purple-500/10"
              />
            </div>
            <div className="flex-1 relative mt-3 md:mt-0">
              <div className="absolute md:top-0 -top-5 right-0 text-xs md:text-sm text-pink-400 font-medium font-mono tracking-wider">
                July 2025 – Present
              </div>
              <h1 className="text-cyan-300 text-xl md:text-2xl font-semibold mb-1 cyan-glow-text">Microsoft Student Chapter – MSIT</h1>
              <h3 className="text-purple-300 text-md md:text-lg mb-2 font-mono">Deputy Head, Web Development Department</h3>
              <p className="text-gray-300 text-sm md:text-base space-y-1.5 leading-relaxed">
                • Coordinate with the web team to develop and maintain event pages and chapter websites.<br />
                • Mentor junior developers for career selection, assist with debugging.<br />
                • Track team progress and support members with development and documentation.<br />
                • Plan tasks collaboratively with the core team in alignment with chapter goals.
              </p>
            </div>
          </div>
        </TiltCard>

        {/* Hackathon Experience */}
        <TiltCard maxTilt={4} scale={1.015}>
          <div className="flex flex-col md:flex-row premium-card rounded-2xl p-6 gap-4 md:gap-6 bg-slate-950/20 transition-all duration-300">
            <div className="flex-shrink-0 mx-auto md:mx-0">
              <img 
                src="./images/hackathon.jpeg"
                alt="Hackathon experience"
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border border-purple-500/10"
              />
            </div>
            <div className="flex-1 relative mt-3 md:mt-0">
              <div className="absolute md:top-0 -top-5 right-0 text-xs md:text-sm text-pink-400 font-medium font-mono tracking-wider">
                2024 – Present
              </div>
              <h1 className="text-cyan-300 text-xl md:text-2xl font-semibold mb-1 cyan-glow-text">Hackathon Participant</h1>
              <h3 className="text-purple-300 text-md md:text-lg mb-2 font-mono">Various National and College-level Hackathons</h3>
              <p className="text-gray-300 text-sm md:text-base space-y-1.5 leading-relaxed">
                • Participated in 5+ hackathons, including Code for Bharat, Code Kshetra, and institute-level tech fests.<br />
                • Worked on real-world challenges in domains such as education, productivity, and AI using the MERN stack and blockchain tools.<br />
                • Handled backend integration and collaborative development under tight time constraints, contributing to idea pitching and demo presentation.
              </p>
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  );
}

export default Experience;
