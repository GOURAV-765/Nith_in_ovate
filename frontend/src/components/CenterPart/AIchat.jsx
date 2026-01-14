import React, { useEffect, useRef, useState } from "react";
import { useBackendStore } from "../../store/Backend";
import { IoClose } from "react-icons/io5";
import { FiMinus } from "react-icons/fi";
import { LuMaximize2 } from "react-icons/lu";
import {Loader} from "lucide-react"
const AIchat = ({ showChat, setShowChat }) => {
  const [small, setSmall] = useState(true);
  const { askAI, AiMessages, getPreviosReq, isResponseComing } = useBackendStore();
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const lastMsg = useRef();
  useEffect(() => {
    // getPreviosReq();
    if (lastMsg.current) {
      lastMsg.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSendMessage = async () => {
    if (!msg.trim()) return;
    setLoading(true);
    await askAI({ msg });
    await getPreviosReq();
    setMsg("");
    setLoading(false);
    if (lastMsg.current) {
      lastMsg.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleQuickQuestion = async (question) => {
    setMsg(question);
    setLoading(true);
    await askAI({ msg: question });
    await getPreviosReq();
    setMsg("");
    setLoading(false);
    if (lastMsg.current) {
      lastMsg.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const quickQuestions = [
    "What projects has Nithin worked on?",
    "What is Nithin's tech stack?",
    "Is Nithin open to internships?"
  ];

  const renderMessages = (AiMessages || []).map((message, index) => {
    if (message.sender === "User") {
      return (
        <div key={index} className="flex justify-end">
          <div className="bg-blue-600 text-white px-3 py-2 rounded-t-2xl rounded-bl-2xl max-w-[70%] shadow">
            {message.content}
          </div>
        </div>
      );
    }
    if (message.sender === "AI") {
      return (
        <div key={index} ref={lastMsg} className="flex justify-start">
          <div className="bg-blue-200 text-gray-900 px-3 py-2 rounded-t-2xl rounded-br-2xl max-w-[70%] shadow">
            {message.content}
          </div>
        </div>
      );
    }
    return null;
  });

  return (
    <div
      className={`
      md:-translate-x-5 translate-x-5 z-[9999]
      ${
        small
          ? "w-[85vw] h-[70vh] translate-y-10 translate-x-[4rem] md:w-[53vw] md:h-[70vh]"
          : "w-[88vw]  h-[80vh] translate-y-10 translate-x-[4rem] md:w-[70vw] md:h-[95vh] md:translate-y-14"
      }
      transition-all duration-700 bg-black/80 backdrop-blur-sm 
      border border-white/30 rounded-2xl 
      shadow-[0px_8px_32px_rgba(0,255,255,0.3)] 
      flex flex-col overflow-hidden
    `}
    >
      <div className="flex justify-between items-center bg-slate-600 px-4 py-2">
        <div className="flex gap-2">
          <div
            onClick={() => setShowChat(false)}
            className="bg-[#FF5F57] p-1 cursor-pointer rounded-full h-3 w-3 flex items-center justify-center group hover:scale-110 transition-transform"
          >
            <span className="opacity-0 group-hover:opacity-100 text-black">
              <IoClose size={8} />
            </span>
          </div>
          <div
            onClick={() => setSmall(true)}
            className="bg-[#FFBD2E] p-1 cursor-pointer rounded-full h-3 w-3 flex items-center justify-center group hover:scale-110 transition-transform"
          >
            <span className="opacity-0 group-hover:opacity-100 text-black">
              <FiMinus size={8} />
            </span>
          </div>
          <div
            onClick={() => setSmall(false)}
            className="bg-[#28C940] group cursor-pointer rounded-full h-3 w-3 flex items-center justify-center hover:scale-110 transition-transform"
          >
            <span className="opacity-0 group-hover:opacity-100 text-black">
              <LuMaximize2 size={8} />
            </span>
          </div>
        </div>
        <div className="font-semibold text-sm text-white">Ask about me.</div>
        <div className="rounded-full w-3 h-3 bg-blue-300 animate-pulse"></div>
      </div>

      <div className="flex-1 overflow-y-auto bg-black/20 p-4 space-y-3 relative">
        {/* Custom Server Startup Notification */}
        {!isResponseComing && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-lg shadow-lg font-semibold text-center animate-pulse">
              Starting up the server, this may take a moment...
            </div>
          </div>
        )}

        {!AiMessages || AiMessages.length === 0 ? (
          <div className="h-full w-full flex flex-col items-center justify-center space-y-6">
            <div className="text-center space-y-4">
              <p className="text-white font-semibold text-lg">
                Curious about Nithin?
              </p>
              <p className="text-gray-300 text-sm max-w-xs">
                Ask me about his projects, tech stack, internships, or what he's currently building.
              </p>
            </div>
            
            <div className="flex flex-col gap-3 w-full px-4">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  disabled={loading}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-600 text-white px-4 py-3 rounded-lg transition text-sm font-medium text-left"
                >
                  <span className="text-gray-300">e.g. </span>
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {renderMessages}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-blue-200 text-gray-900 px-3 py-2 rounded-t-2xl rounded-br-2xl max-w-[70%] shadow flex items-center gap-2">
                  <span className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-150"></span>
                  <span className="w-2 h-2 bg-gray-600 rounded-full animate-bounce delay-300"></span>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <div className="border-t p-3 flex items-center gap-2 bg-black">
        <input
          onChange={(e) => setMsg(e.target.value)}
          type="text"
          value={msg}
          placeholder="Enter your question..."
          className="flex-1 min-w-0 bg-black text-yellow-50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSendMessage();
          }}
          disabled={loading}
        />
        {loading ? (
          <div className="animate-spin text-indigo-500 px-4 py-2"><Loader/></div>
        ) : (
          <button
            onClick={handleSendMessage}
            className="flex-shrink-0 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            disabled={loading}
          >
            {loading ? "Loading" : "Send"}
          </button>
        )}
      </div>
    </div>
  );
};

export default AIchat;
