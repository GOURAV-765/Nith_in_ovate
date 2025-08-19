import React, { useState } from "react";
import { VscGithubInverted } from "react-icons/vsc";
import { FaArrowRight } from "react-icons/fa";

const ProjectCard = ({ project }) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="bg-transparent relative border border-gray-700 backdrop-blur-md rounded-2xl px-6 py-3 shadow-lg text-white max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col items-center space-y-2">
        <h1 className="text-3xl font-extrabold text-purple-400">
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
            controls
            autoPlay
            muted
            loop
            playsInline
            poster="/thumbs/demo.jpg"
            className="rounded-2xl shadow-lg border border-gray-600"
          >
            Sorry, your browser can’t play this video.
          </video>

          {/* Tech Stack */}
          <div className="mt-3 hidden md:block">
            <h2 className="text-lg font-semibold text-yellow-400">Tech Stack</h2>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.stack.map((tech, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1 text-sm rounded-full border border-gray-600 bg-gray-900/50 text-gray-300 hover:text-white hover:border-cyan-400 transition"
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
              className="flex items-center gap-2 px-2 py-2 rounded-xl border border-gray-600 text-gray-300 hover:text-white hover:border-cyan-400 transition"
            >
              <VscGithubInverted className="text-base" />
              Repo.
            </button>

            {project.title.includes("FreshWords") ? (
              <button
                onClick={() => window.open(project.link, "_blank")}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-600 text-gray-300 hover:text-white hover:border-pink-400 transition group"
              >
                Download Build
                <FaArrowRight className="text-base transform transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            ) : (
              <button
                onClick={() => window.open(project.link, "_blank")}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-600 text-gray-300 hover:text-white hover:border-pink-400 transition group"
              >
                Live Link
                <FaArrowRight className="text-base transform transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>

        <div className="hidden md:block flex-1 top-[7rem] right-5 z-50 absolute w-[45%] space-y-4">
          <h1 className="text-2xl font-bold text-cyan-400">Project Details</h1>

          <div>
            <h2 className="text-lg font-semibold text-pink-400">Key Features</h2>
            <ul className="list-disc list-inside text-gray-200 space-y-1 mt-2">
              {project.features.map((feature, idx) => (
                <li key={idx} className="hover:text-white transition">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="md:hidden mt-0">
          <h2 className="text-lg font-semibold text-pink-400">Key Features</h2>
          <ul className="list-disc list-inside text-gray-200 space-y-1 mt-2">
            {project.features.slice(0, 1).map((feature, idx) => (
              <li key={idx} className="hover:text-white transition">
                {feature}
              </li>
            ))}
          </ul>
          {project.features.length > 1 && (
            <button
              onClick={() => setShowModal(true)}
              className="mt-3 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 transition"
            >
              Read More
            </button>
          )}
          
        </div>
      </div>

      {showModal && (
        <div className="absolute inset-0 z-[9999] flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="bg-gray-900 rounded-2xl py-4 px-4 w-full max-w-lg shadow-lg absolute">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              ✖
            </button>
            <div className="flex mb-3 flex-col items-center space-y-2">
              <h1 className="text-3xl font-extrabold text-purple-400">
                {project.title}
              </h1>
              <p className="text-gray-300 leading-relaxed">{project.description}</p>
            </div>
            <h2 className="text-xl font-bold text-cyan-400 mb-3">All Features</h2>
            <ul className="list-disc list-inside text-gray-200 space-y-2 max-h-[60vh] overflow-y-auto">
              {project.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <div className="mt-3 z-[9999] ">
            <h2 className="text-lg font-semibold text-yellow-400">Tech Stack</h2>
            <div className="flex flex-wrap z-[9999] gap-2 mt-2">
              {project.stack.map((tech, idx) => (
                <div
                  key={idx}
                  className="px-3 py-1 z-[9999]  text-sm rounded-full border border-gray-600 bg-gray-900/50 text-gray-300 hover:text-white hover:border-cyan-400 transition"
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
  );
};

export default ProjectCard;
