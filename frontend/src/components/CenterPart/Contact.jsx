import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { VscGithubInverted } from "react-icons/vsc";
import DecryptedText from "../DecryptedText";

const BASE_URL = process.env.NODE_ENV === 'development'
   ? "http://localhost:5000/api"
   : "https://nith-in-ovate.onrender.com/api";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("Please enter a valid email");
      return;
    }
    if (!formData.subject.trim()) {
      toast.error("Please enter a subject");
      return;
    }
    if (!formData.message.trim()) {
      toast.error("Please enter your message");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post(`${BASE_URL}/contact/send`, formData);

      if (response.data.success) {
        toast.success(response.data.message || "Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      }
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage = error.response?.data?.message || 
                           error.response?.data?.error ||
                           "Failed to send message. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-transparent min-h-screen flex flex-col items-center justify-center px-2 md:px-4">
      <div className="relative w-full flex items-center justify-center mb-6 py-2">
        <h1 className="md:text-3xl text-xl font-semibold text-white relative z-10 cyan-glow-text cursor-default">
          <DecryptedText text="Reach out" />
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-950/20 to-transparent pointer-events-none" />
      </div>

      <div className="max-w-3xl premium-card rounded-3xl md:px-6 py-4 md:py-6 w-full grid md:grid-cols-2 gap-6 items-center">
        {/* Info Section */}
        <div className="text-gray-300 bg-slate-950/25 rounded-2xl shadow-lg p-6 h-full border border-purple-500/10 md:space-y-4 space-y-2 relative flex flex-col justify-between">
          <div>
            <p className="font-medium text-sm leading-relaxed font-mono">
              <span className="text-cyan-400 font-bold">&gt; COMMS SYSTEM ACTIVATED</span><br />
              I’ll get back to you once I receive your message. Or feel free to
              reach out manually at:
              <a
                href="mailto:nithin30302@gmail.com"
                className="text-cyan-400 hover:text-cyan-200 block mt-1 font-bold transition-colors"
              >
                nithin30302@gmail.com
              </a>
            </p>
            <div className="font-medium text-sm font-mono mt-4">
              <span className="text-purple-400 font-bold">&gt; DIRECT CONNECTS:</span>
              <div className="text-purple-300 cursor-pointer flex flex-col gap-2 font-semibold mt-2">
                <span className="flex items-center gap-2 hover:text-cyan-300 hover:scale-105 duration-200 transition-all">
                  <FaLinkedin className="text-cyan-400" /> Linkedin
                </span>
                <span className="flex items-center gap-2 hover:text-cyan-300 hover:scale-105 duration-200 transition-all">
                  <VscGithubInverted className="text-cyan-400" /> GitHub
                </span>
              </div>
            </div>
          </div>
          <img
            src="./Aeroplane.png"
            alt="Paper Plane"
            className="w-full max-w-[180px] mx-auto drop-shadow-[0_0_15px_rgba(34,211,238,0.3)] animate-[planeTilt_4s_infinite_ease-in-out] mt-4"
          />
        </div>

        {/* Form Section (Retro-Futuristic Terminal CLI) */}
        <div className="bg-slate-950/50 rounded-2xl w-full h-full shadow-[0_0_20px_rgba(6,182,212,0.05)] p-6 border border-cyan-500/20 flex flex-col justify-center relative group">
          {/* Cyber Brackets */}
          <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-cyan-400/40 rounded-tl" />
          <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t border-r border-cyan-400/40 rounded-tr" />
          <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b border-l border-cyan-400/40 rounded-bl" />
          <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-cyan-400/40 rounded-br" />

          {/* Form UI */}
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <h1 className="text-white text-center border-b border-cyan-500/10 pb-2.5 font-bold text-base mb-4 text-cyan-300 cyan-glow-text uppercase tracking-widest flex items-center justify-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse inline-block" />
              SECURE_COMMS_SHELL.SH
            </h1>
            
            <div>
              <label className="block text-cyan-400/80 mb-1 text-[10px] uppercase font-bold tracking-wider">
                visitor@ksnithin:~$ enter_name
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-cyan-400 font-bold">&gt;</span>
                <input
                  value={formData.name}
                  type="text"
                  name="name"
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  disabled={isLoading}
                  className="w-full pl-8 pr-4 py-2.5 rounded-lg bg-slate-950/80 text-cyan-200 placeholder-cyan-800/40 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.15)] transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-cyan-400/80 mb-1 text-[10px] uppercase font-bold tracking-wider">
                visitor@ksnithin:~$ enter_email
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-cyan-400 font-bold">&gt;</span>
                <input
                  value={formData.email}
                  type="email"
                  name="email"
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  disabled={isLoading}
                  className="w-full pl-8 pr-4 py-2.5 rounded-lg bg-slate-950/80 text-cyan-200 placeholder-cyan-800/40 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.15)] transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-cyan-400/80 mb-1 text-[10px] uppercase font-bold tracking-wider">
                visitor@ksnithin:~$ enter_subject
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-cyan-400 font-bold">&gt;</span>
                <input
                  value={formData.subject}
                  type="text"
                  name="subject"
                  onChange={handleChange}
                  placeholder="Project Collaboration"
                  required
                  disabled={isLoading}
                  className="w-full pl-8 pr-4 py-2.5 rounded-lg bg-slate-950/80 text-cyan-200 placeholder-cyan-800/40 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.15)] transition-all disabled:opacity-50"
                />
              </div>
            </div>

            <div>
              <label className="block text-cyan-400/80 mb-1 text-[10px] uppercase font-bold tracking-wider">
                visitor@ksnithin:~$ enter_message
              </label>
              <div className="relative flex items-start">
                <span className="absolute left-3 top-3 text-cyan-400 font-bold">&gt;</span>
                <textarea
                  value={formData.message}
                  name="message"
                  rows="4"
                  onChange={handleChange}
                  placeholder="Type transmission payload here..."
                  required
                  disabled={isLoading}
                  className="w-full pl-8 pr-4 py-2.5 rounded-lg bg-slate-950/80 text-cyan-200 placeholder-cyan-800/40 border border-cyan-500/20 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.15)] transition-all disabled:opacity-50"
                ></textarea>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center gap-3 items-center py-3 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/40 hover:border-cyan-400 text-cyan-300 hover:text-white rounded-lg shadow-[0_0_12px_rgba(34,211,238,0.08)] hover:shadow-[0_0_20px_rgba(34,211,238,0.22)] transition-all duration-300 font-bold uppercase tracking-widest disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed cursor-pointer relative overflow-hidden"
            >
              {isLoading ? (
                <>
                  <Loader size={14} className="animate-spin text-cyan-400" />
                  <span>TRANSMITTING...</span>
                </>
              ) : (
                <>
                  <span>INITIATE TRANSMISSION</span>
                  <span>📧</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
