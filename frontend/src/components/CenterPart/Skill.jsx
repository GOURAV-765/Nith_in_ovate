import React from 'react'
import SkillGraph from './SkillGraph'

const Skill = () => {
  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative w-full flex items-center justify-center  border-gradient-to-r from-transparent via-black/80 to-transparent py-2">
        <h1 className="md:text-3xl text-xl md:font-semibold font-medium text-white relative z-10">
          Skills & Technologies
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r border-gradient-to-r from-transparent via-slate-900/80 to-transparent pointer-events-none" />
      </div>

      <div className="md:mx-4 my-6 w-full rounded-3xl border border-white border-dashed border-opacity-50 md:p-4 p-1">
        <SkillGraph />
      </div>
    </div>
  )
}

export default Skill
