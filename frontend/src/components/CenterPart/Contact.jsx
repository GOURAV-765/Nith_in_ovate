import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { VscGithubInverted } from "react-icons/vsc";

const BASE_URL = process.env.NODE_ENV === 'development'
   ? "http://localhost:4000/api"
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
      console.error("Error response:", error.response?.data);
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error ||
                          "Failed to send message. Please try again.";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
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

            </div>
          </p>
          <img
            src="./Aeroplane.png"
            alt="Paper Plane"
            className="w-full  mx-auto drop-shadow-lg animate animate-[planeTilt_4s_infinite_ease-in-out]"
          />
        </div>

        {/* Form Section */}
        <div className="bg-black/20 rounded-2xl w-full h-full shadow-lg p-6 border border-white/10 flex flex-col justify-center">
          <form onSubmit={handleSubmit} className="space-y-4">
            <h1 className="text-white text-center shadow-sm rounded-xl py-1 shadow-yellow-50 font-semibold text-2xl mb-2">
              Send a message
            </h1>
            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Your Name
              </label>
              <input
                value={formData.name}
                type="text"
                name="name"
                onChange={handleChange}
                placeholder="John Doe"
                required
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Email Address
              </label>
              <input
                value={formData.email}
                type="email"
                name="email"
                onChange={handleChange}
                placeholder="your@email.com"
                required
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Subject
              </label>
              <input
                value={formData.subject}
                type="text"
                name="subject"
                onChange={handleChange}
                placeholder="Project Collaboration"
                required
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">
                Message
              </label>
              <textarea
                value={formData.message}
                name="message"
                rows="4"
                onChange={handleChange}
                placeholder="Type your message here..."
                required
                disabled={isLoading}
                className="w-full px-4 py-2 rounded-lg bg-black/30 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400 disabled:opacity-50"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center gap-3 items-center py-3 group bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 transition text-white rounded-lg shadow-md disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader size={18} className="animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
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
