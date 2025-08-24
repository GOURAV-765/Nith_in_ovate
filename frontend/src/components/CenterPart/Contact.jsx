import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { VscGithubInverted } from "react-icons/vsc";
import { SiLeetcode } from "react-icons/si";
import emailjs from "emailjs-com";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("form"); 

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("loading");

    emailjs
    .send(
      "service_5hp0ead",
      "template_f4t9pj6",
      { name, email, message },
      "LOPPlYGJu3PC56i9V"
    )
    .then(() => {
      setStatus("done");
      setName("");
      setEmail("");
      setMessage("");
    })
    .catch((err) => {
      // console.error(err);
      setStatus("form");
    });

    
  };

  return (
    <div className="bg-black/40 min-h-screen flex flex-col items-center justify-center px-2 md:px-4">
      <div className="relative w-full flex items-center justify-center mb-6 py-2">
        <h1 className="md:text-3xl text-xl font-semibold text-white relative z-10">
          Reach out
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-900/80 to-transparent pointer-events-none" />
      </div>

      <div className="max-w-3xl border border-white/30 rounded-3xl md:px-6 py-3 md:py-6 w-full grid md:grid-cols-2 gap-6 items-center">
        {/* Info Section */}
        <div className="text-gray-200 bg-black/20 rounded-2xl shadow-lg p-6 h-full border border-white/10 md:space-y-4 space-y-1  mb-0 md:mb-0 ">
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
          <p className="font-medium">
            Or reach me out at
            <div className="text-yellow-50 cursor-pointer flex flex-col gap-2 font-semibold mt-2">
              <span className="flex items-center gap-2 hover:text-yellow-200">
                <FaLinkedin /> Linkedin
              </span>
              <span className="flex items-center gap-2 hover:text-yellow-200">
                <VscGithubInverted /> GitHub
              </span>
              <span className="flex items-center gap-2 hover:text-yellow-200">
                <SiLeetcode /> LeetCode
              </span>
            </div>
          </p>
          <img
            src="./Aeroplane.png"
            alt="Paper Plane"
            className="w-full  mx-auto drop-shadow-lg animate animate-[planeTilt_4s_infinite_ease-in-out]"
          />
        </div>

        {/* Chat Section */}
        <div className="bg-black/20 rounded-2xl w-full h-full shadow-lg p-6 border border-white/10 flex flex-col justify-center">
          {status === "form" && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h1 className="text-white text-center shadow-sm rounded-xl py-1 shadow-yellow-50 font-semibold text-2xl mb-2">
                Send a message
              </h1>
              <div>
                <label className="block text-sm text-gray-300 mb-1">
                  Email Address
                </label>
                <input
                  value={email}
                  type="email"
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="emailaddress@gmail.com"
                  required
                  className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">
                  Your Good Name
                </label>
                <input
                  value={name}
                  type="text"
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-1">
                  Message
                </label>
                <textarea
                  value={message}
                  rows="4"
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message here..."
                  required
                  className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center gap-3 items-center py-3 group bg-cyan-500 hover:bg-cyan-600 transition text-white rounded-lg shadow-md"
              >
                Send Message{" "}
                <FaPaperPlane className="group-hover:translate-x-3 group-hover:scale-125 group-hover:-translate-y-3 transition-all duration-500" />
              </button>
            </form>
          )}

          {status === "loading" && (
            <div className="flex justify-center items-center h-full">
              <p className="text-gray-200 animate-pulse">
                Sending your message...
              </p>
            </div>
          )}

          {status === "done" && (
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="bg-cyan-500/20 border border-cyan-400 text-cyan-200 px-4 py-3 rounded-xl shadow-md max-w-xs">
                <p>✅ Thanks for your response!</p>
              </div>
              <div className="bg-yellow-500/20 border border-yellow-400 text-yellow-200 px-4 py-3 rounded-xl shadow-md max-w-xs self-end">
                <p>Nithin will reply to you shortly 😊</p>
              </div>
              <button
                onClick={() => setStatus("form")}
                className="mt-4 text-sm text-gray-300 hover:text-white underline"
              >
                Send another message
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
