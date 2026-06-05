import React from 'react'
import SkillGraph from './SkillGraph'
import DecryptedText from '../DecryptedText'

const Skill = () => {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative w-full flex items-center justify-center py-2">
        <h1 className="md:text-3xl text-xl md:font-semibold font-medium text-white relative z-10 cyan-glow-text cursor-default">
          <DecryptedText text="Skills & Technologies" />
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-950/20 to-transparent pointer-events-none" />
      </div>

      <div className="md:mx-4 my-6 w-full rounded-3xl premium-card md:p-4 p-1">
        <SkillGraph />
      </div>
    </div>
  )
}

export default Skill
