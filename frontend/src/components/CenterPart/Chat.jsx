import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";
import { IoClose } from "react-icons/io5";
import { FiMinus } from "react-icons/fi";
import { LuMaximize2 } from "react-icons/lu";
import { Loader } from "lucide-react";
import toast from "react-hot-toast";
import axios from "axios";
import { io } from "socket.io-client";
import NithinChatInterface from "./NithinChatInterface";

const NITHIN_ID = "fadbe442-b453-4baa-ba28-3d442708adcd";
const BASE_URL = process.env.NODE_ENV === 'development'
   ? "http://localhost:4000/api"
   : "https://nith-in-ovate.onrender.com/api";

const Chat = ({ setShowMessage }) => {
  const userId = localStorage.getItem("userId");
  const isNithin = userId === NITHIN_ID;

  // If user is Nithin, show the Nithin chat interface
  if (isNithin) {
    return <NithinChatInterface setShowMessage={setShowMessage} />;
  }

  // Otherwise show regular chat interface for sending messages to Nithin
  return <RegularChat setShowMessage={setShowMessage} userId={userId} />;
};

const RegularChat = ({ setShowMessage, userId }) => {
  const [isSmall, setIsSmall] = useState(true);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);

  const messagesEndRef = useRef();
  const lastMessageCountRef = useRef(0);
  const loadingRef = useRef(false);
  const messagesContainerRef = useRef(null);
  const socketRef = useRef(null);

  // Connect socket for realtime updates
  useEffect(() => {
    if (!userId || socketRef.current) return;

    const socketUrl = process.env.NODE_ENV === "development"
      ? "http://localhost:4000"
      : "https://nith-in-ovate.onrender.com";

    const socket = io(socketUrl, {
      query: { userId },
      withCredentials: true,
      transports: ["websocket", "polling"],
    });

    socket.on("nithinChatMessage", (payload) => {
      if (payload?.visitorId !== userId) return;

      setChatMessages((prev) => [...prev, payload.message]);
    });

    socketRef.current = socket;

    return () => {
      socket.off("nithinChatMessage");
      socket.disconnect();
      socketRef.current = null;
    };
  }, [userId]);

  // Load chat history on mount
  useEffect(() => {
    if (!loadingRef.current && userId) {
      loadingRef.current = true;
      const loadChatHistory = async () => {
        try {
          const response = await axios.get(`${BASE_URL}/nithin-chat/history/${userId}`);
          if (response.data.success && response.data.data) {
            setChatMessages(response.data.data.messages || []);
          }
        } catch (error) {
          console.log("Error loading chat history:", error);
        }
      };
      loadChatHistory();
    }
  }, [userId]);

  // Auto scroll to latest message
  useLayoutEffect(() => {
    const messageCount = chatMessages?.length || 0;
    if (messageCount === 0) return;

    const scrollToBottom = () => {
      if (messagesContainerRef.current) {
        messagesContainerRef.current.scrollTop =
          messagesContainerRef.current.scrollHeight;
      } else if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({
          behavior: "auto",
          block: "end",
        });
      }
      lastMessageCountRef.current = messageCount;
    };

    scrollToBottom();
    const timer = setTimeout(scrollToBottom, 50);
    return () => clearTimeout(timer);
  }, [chatMessages]);

  // Render messages
  const renderedMessages = useMemo(() => {
    if (!chatMessages || chatMessages.length === 0) return null;

    return chatMessages.map((msgObj, index) => {
      const isNithinMessage = msgObj.sender === "Nithin";

      return (
        <div
          key={`msg-${index}-${msgObj.timestamp || Date.now()}`}
          className={`flex ${
            isNithinMessage ? "justify-end" : "justify-start"
          } mb-3`}
        >
          <div
            className={`px-4 py-2 rounded-2xl max-w-[70%] shadow-md break-words ${
              isNithinMessage
                ? "bg-gradient-to-r from-green-600 to-green-700 text-white rounded-bl-sm"
                : "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-900 rounded-br-sm"
            }`}
          >
            <p>{msgObj.content}</p>
            {msgObj.timestamp && (
              <p className="text-xs opacity-70 mt-1">
                {new Date(msgObj.timestamp).toLocaleTimeString()}
              </p>
            )}
          </div>
        </div>
      );
    });
  }, [chatMessages]);

  // Send message to Nithin
  const handleSendMessage = useCallback(async () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || isLoading || !userId) return;

    setIsLoading(true);
    const currentMessage = trimmedMessage;
    setMessage("");

    try {
      const response = await axios.post(`${BASE_URL}/nithin-chat/send`, {
        visitorId: userId,
        message: currentMessage,
      });

      if (response.data.success) {
        toast.success("Message sent to Nithin!");
        setChatMessages(response.data.data.messages || []);
      }
    } catch (error) {
      console.log("Error sending message:", error);
      toast.error("Failed to send message");
      setMessage(currentMessage);
    } finally {
      setIsLoading(false);
    }
  }, [message, userId, isLoading]);

  // Handle key down
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
      }
    },
    [handleSendMessage]
  );

  return (
    <div className="flex h-full w-full">
      <div
        className={`
            md:-translate-x-5 translate-x-5 z-[9999]
            ${
              isSmall
                ? "w-[85vw] h-[70vh] translate-y-10 translate-x-[4rem] md:w-[53vw] md:h-[76vh] md:translate-y-5"
                : "w-[88vw] h-[80vh] translate-y-10 translate-x-[4rem] md:w-[70vw] md:h-[95vh] md:translate-y-14"
            }
            transition-all duration-700 bg-black/80 backdrop-blur-sm 
            border border-white/30 rounded-2xl 
            shadow-[0px_8px_32px_rgba(0,255,255,0.3)] 
            flex flex-col overflow-hidden
         `}
      >
        {/* Chat Messages Area */}
        <div className="flex flex-col flex-1 min-w-0 min-h-0">
          {/* Header */}
          <div className="flex justify-between items-center bg-gradient-to-r from-slate-700 to-slate-600 px-4 py-3 border-b border-white/10">
            <div className="flex gap-2">
              <div
                onClick={() => setShowMessage(false)}
                className="bg-[#FF5F57] p-1 cursor-pointer rounded-full h-3 w-3 flex items-center justify-center group hover:scale-110 transition-transform"
              >
                <span className="opacity-0 group-hover:opacity-100 text-black">
                  <IoClose size={8} />
                </span>
              </div>
              <div
                onClick={() => setIsSmall(true)}
                className="bg-[#FFBD2E] p-1 cursor-pointer rounded-full h-3 w-3 flex items-center justify-center group hover:scale-110 transition-transform"
              >
                <span className="opacity-0 group-hover:opacity-100 text-black">
                  <FiMinus size={8} />
                </span>
              </div>
              <div
                onClick={() => setIsSmall(false)}
                className="bg-[#28C940] cursor-pointer rounded-full h-3 w-3 flex items-center justify-center hover:scale-110 transition-transform"
              >
                <span className="opacity-0 group-hover:opacity-100 text-black">
                  <LuMaximize2 size={8} />
                </span>
              </div>
            </div>

            <div className="font-semibold text-sm text-white truncate max-w-xs">
              💬 Chat with Nithin
            </div>

            <div className="rounded-full w-3 h-3 bg-green-400 animate-pulse shadow-lg"></div>
          </div>

          {/* Messages Area */}
          <div
            ref={messagesContainerRef}
            className="flex-1 min-h-0 overflow-y-auto p-4 bg-black/20"
            style={{ scrollbarWidth: "thin" }}
          >
            {!chatMessages || chatMessages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500 font-medium text-center">
                  💬 No messages yet
                  <br />
                  <span className="text-sm text-gray-400">
                    Start the conversation with Nithin!
                  </span>
                </p>
              </div>
            ) : (
              <>
                {renderedMessages}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-gradient-to-r from-gray-900 to-black">
            <div className="flex gap-3">
              <input
                onChange={(e) => setMessage(e.target.value)}
                type="text"
                value={message}
                placeholder="Type your message..."
                className="flex-1 bg-gray-800/90 text-white placeholder-gray-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-800 transition-all border border-gray-600"
                onKeyDown={handleKeyDown}
                disabled={isLoading}
              />

              {isLoading ? (
                <div className="animate-spin text-indigo-500 px-4 py-2">
                  <Loader />
                </div>
              ) : (
                <button
                  onClick={handleSendMessage}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg font-medium"
                  disabled={isLoading || !message.trim()}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-xs">Sending...</span>
                    </div>
                  ) : (
                    "Send"
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
