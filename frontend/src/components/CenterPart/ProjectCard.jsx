import React, { useState } from "react";
import { VscGithubInverted } from "react-icons/vsc";
import { FaArrowRight } from "react-icons/fa";
import TiltCard from "../TiltCard";

const ProjectCard = ({ project }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <TiltCard maxTilt={4} scale={1.015}>
      <div className="premium-card relative rounded-2xl px-6 py-4 shadow-2xl text-white max-w-4xl mx-auto space-y-6 transition-all duration-300">
        <div className="flex flex-col items-center space-y-2">
          <h1 className="text-3xl font-extrabold text-cyan-300 cyan-glow-text tracking-wide">
            {project.title}
          </h1>
          <p className="text-gray-300 hidden md:block leading-relaxed">{project.description}</p>
          <p className="text-gray-300 block md:hidden leading-relaxed">{project.description.length > 100 ? project.description.substr(0,70)+ "..."  : project.description}</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Left: Video + Stack + Buttons */}
          <div className="flex w-full md:w-[50%] flex-col">
            <video
              src={project.video}
              autoPlay
              muted
              loop
              playsInline
              poster="/thumbs/demo.jpg"
              className="rounded-2xl shadow-lg border border-purple-500/10"
            >
              Sorry, your browser can’t play this video.
            </video>

            {/* Tech Stack */}
            <div className="mt-3 hidden md:block">
              <h2 className="text-sm font-semibold text-cyan-300 cyan-glow-text">&gt; Tech Stack</h2>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.stack.map((tech, idx) => (
                  <div
                    key={idx}
                    className="px-3 py-1 text-[11px] rounded-full border border-purple-500/20 bg-purple-950/10 text-purple-300 hover:text-white hover:border-cyan-300 transition-all duration-300"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-3">
              <button
                onClick={() => window.open(project.github, "_blank")}
                className="flex items-center gap-2 px-3 py-2 text-xs rounded-xl border border-purple-500/30 text-purple-300 hover:text-white hover:border-cyan-300 bg-purple-950/10 transition-all duration-300"
              >
                <VscGithubInverted className="text-sm" />
                Repo.
              </button>

              {project.title.includes("FreshWords") ? (
                <button
                  onClick={() => window.open(project.link, "_blank")}
                  className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-purple-500/30 text-purple-300 hover:text-white hover:border-pink-300 bg-purple-950/10 transition-all duration-300 group"
                >
                  Download Build
                  <FaArrowRight className="text-xs transform transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              ) : (
                <button
                  onClick={() => window.open(project.link, "_blank")}
                  className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-purple-500/30 text-purple-300 hover:text-white hover:border-pink-300 bg-purple-950/10 transition-all duration-300 group"
                >
                  Live Link
                  <FaArrowRight className="text-xs transform transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              )}
            </div>
          </div>

          <div className="hidden md:block flex-1 top-[7.5rem] right-5 z-20 absolute w-[45%] space-y-4">
            <h1 className="text-xl font-bold text-cyan-300 cyan-glow-text">Project Details</h1>

            <div>
              <h2 className="text-xs font-semibold text-pink-300 pink-glow-text">Key Features</h2>
              <ul className="list-disc list-inside text-gray-300 space-y-1.5 mt-2 text-xs">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="hover:text-white transition-all duration-200">
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:hidden mt-0">
            <h2 className="text-xs font-semibold text-pink-300 pink-glow-text">Key Features</h2>
            <ul className="list-disc list-inside text-gray-300 space-y-1.5 mt-2 text-xs">
              {project.features.slice(0, 1).map((feature, idx) => (
                <li key={idx} className="hover:text-white transition-all duration-200">
                  {feature}
                </li>
              ))}
            </ul>
            {project.features.length > 1 && (
              <button
                onClick={() => setShowModal(true)}
                className="mt-3 px-3 py-1.5 text-xs rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 hover:bg-purple-500/40 transition-all"
              >
                Read More
              </button>
            )}
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-black/85 backdrop-blur-sm px-4">
            <div className="premium-card bg-[#0b0820] rounded-2xl py-6 px-6 w-full max-w-lg shadow-2xl absolute border border-purple-500/30">
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-cyan-300 hover:text-white font-bold"
              >
                ✖
              </button>
              <div className="flex mb-4 flex-col items-center space-y-2 mt-4">
                <h1 className="text-2xl font-extrabold text-cyan-300 cyan-glow-text">
                  {project.title}
                </h1>
                <p className="text-xs text-gray-300 text-center leading-relaxed">{project.description}</p>
              </div>
              <h2 className="text-sm font-bold text-pink-300 pink-glow-text mb-3">All Features</h2>
              <ul className="list-disc list-inside text-gray-200 space-y-2 max-h-[40vh] overflow-y-auto pr-2 text-xs">
                {project.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <div className="mt-4 border-t border-purple-500/10 pt-3">
                <h2 className="text-xs font-semibold text-cyan-300 mb-2">Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech, idx) => (
                    <div
                      key={idx}
                      className="px-2.5 py-0.5 text-[10px] rounded-full border border-purple-500/20 bg-purple-950/10 text-purple-300"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </TiltCard>
  );
};

export default ProjectCard;
