import React from "react";
import { FaPaperPlane } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { VscGithubInverted } from "react-icons/vsc";
import { SiLeetcode } from "react-icons/si";

const Contact = () => {
  return (
    <div className="bg-black/40  min-h-screen flex flex-col items-center justify-center px-0 md:px-4">
      {/* Heading */}
      <div className="relative w-full flex items-center justify-center  border-gradient-to-r from-transparent via-black/80 to-transparent mb-6 py-2">
        <h1 className="md:text-3xl text-xl md:font-semibold font-medium text-white relative z-10">
          Reach out
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r border-gradient-to-r from-transparent via-slate-900/80 to-transparent pointer-events-none" />
      </div>

      <div className="max-w-3xl border border-white/30 rounded-3xl md:px-6 py-3 md:py-6 w-full grid md:grid-cols-2 gap-10 items-center">
        <div className="text-gray-200 bg-black/20 rounded-2xl shadow-lg p-6 h-full border border-white/10 space-y-4">
          <p className="font-medium">
            I’ll get back to you once I receive your message. Or feel free to
            reach out manually at
            <a
              href="mailto:nithin30302@gmail.com"
              className="text-indigo-400 hover:underline ml-1"
            >
              nithin30302@gmail.com
            </a>
          </p>
          <p className="font-medium flex itmes-center gap-3">
            Or reach me out at <div className="text-yellow-50 cursor-pointer flex- flex-col gap-2 font-semibold">
              <span className="flex items-center gap-1 hover:text-yellow-200"><FaLinkedin/>Linkedin</span><span className="flex items-center gap-1 hover:text-yellow-200"><VscGithubInverted/>GitHub</span><span className="flex items-center gap-1 hover:text-yellow-200"><SiLeetcode/>LeetCode</span>
            </div>
          </p>
          <img
            src="./Aeroplane.png"
            alt="Paper Plane"
            className="w-full mx-auto drop-shadow-lg animate animate-[planeTilt_4s_infinite_ease-in-out]"
          />
        </div>

        <div className=" bg-black/20  rounded-2xl w-full h-full shadow-lg p-6 space-y-4 border border-white/10">
          <form action="" className="space-y-4">
            <h1 className="text-white text-center shadow-sm rounded-xl py-1 shadow-yellow-50 font-semibold text-2xl mb-2">Send a message</h1>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="emailaddress@gmail.com"
                className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Your Good Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Message</label>
              <textarea
                rows="4"
                placeholder="Type your message here..."
                className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center gap-3 items-center  py-3 group bg-cyan-500 hover:bg-cyan-600 transition text-white rounded-lg shadow-md"
            >
              Send Message <FaPaperPlane className="group-hover:translate-x-3 group-hover:scale-125 group-hover:-translate-y-3 transition-all duration-500"/>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;