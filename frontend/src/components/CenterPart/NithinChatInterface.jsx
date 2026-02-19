import React, { useEffect, useLayoutEffect, useRef, useState, useCallback, useMemo } from "react";
import { IoClose } from "react-icons/io5";
import { FiMinus, FiSearch } from "react-icons/fi";
import { useNithinChatStore } from "../../store/NithinChatStore";
import { LuMaximize2 } from "react-icons/lu";
import { Loader } from "lucide-react";
import { io } from "socket.io-client";

const NITHIN_ID = "fadbe442-b453-4baa-ba28-3d442708adcd";

const NithinChatInterface = ({ setShowMessage }) => {
  const [isSmall, setIsSmall] = useState(true);
  const [message, setMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentChatMessages, setCurrentChatMessages] = useState([]);

  const {
    chats,
    selectedVisitor,
    isChatsLoading,
    isSending,
    getAllChats,
    getChatHistory,
    sendReply,
    setSelectedVisitor,
  } = useNithinChatStore();

  const messagesEndRef = useRef();
  const lastMessageCountRef = useRef(0);
  const socketRef = useRef(null);
  const messagesContainerRef = useRef(null);
  const selectedVisitorRef = useRef(null);

  useEffect(() => {
    selectedVisitorRef.current = selectedVisitor;
  }, [selectedVisitor]);

  // Connect socket for realtime updates
  useEffect(() => {
    const userId = localStorage.getItem("userId");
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
      if (!payload?.visitorId) return;

      // Refresh chat list
      getAllChats();

      // Update current chat if it matches
      if (payload.visitorId === selectedVisitorRef.current) {
        setCurrentChatMessages((prev) => [...prev, payload.message]);
      }
    });

    socketRef.current = socket;

    return () => {
      socket.off("nithinChatMessage");
      socket.disconnect();
      socketRef.current = null;
    };
  }, [getAllChats]);

  // Load all chats on mount
  useEffect(() => {
    getAllChats();
  }, [getAllChats]);

  // Load chat history when visitor is selected
  useEffect(() => {
    if (!selectedVisitor) {
      setCurrentChatMessages([]);
      return;
    }

    const loadChatHistory = async () => {
      const history = await getChatHistory(selectedVisitor);
      if (history) {
        setCurrentChatMessages(history.messages || []);
      }
    };

    loadChatHistory();
  }, [selectedVisitor, getChatHistory]);

  // Auto scroll to latest message
  useLayoutEffect(() => {
    const messageCount = currentChatMessages?.length || 0;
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
  }, [currentChatMessages]);

  // Filter visitors based on search
  const filteredChats = useMemo(() => {
    if (!searchTerm) return chats;
    const lowerSearch = searchTerm.toLowerCase();
    return chats.filter(
      (chat) =>
        chat.visitorName?.toLowerCase().includes(lowerSearch) ||
        chat.visitorEmail?.toLowerCase().includes(lowerSearch) ||
        chat.visitorId.toLowerCase().includes(lowerSearch)
    );
  }, [chats, searchTerm]);

  // Rendered messages
  const renderedMessages = useMemo(() => {
    if (!currentChatMessages || currentChatMessages.length === 0) return null;

    return currentChatMessages.map((msgObj, index) => {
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
            <p className="text-xs opacity-70 mt-1">
              {new Date(msgObj.timestamp).toLocaleTimeString()}
            </p>
          </div>
        </div>
      );
    });
  }, [currentChatMessages]);

  const handleSendReply = useCallback(async () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || isSending || !selectedVisitor) return;

    setMessage("");
    await sendReply(selectedVisitor, trimmedMessage);
    
    // Reload chat history
    const history = await getChatHistory(selectedVisitor);
    if (history) {
      setCurrentChatMessages(history.messages || []);
    }
  }, [message, selectedVisitor, isSending, sendReply, getChatHistory]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendReply();
      }
    },
    [handleSendReply]
  );

  const getVisitorName = useCallback((chat) => {
    return chat.visitorName || chat.visitorEmail || chat.visitorId.substring(0, 10);
  }, []);

  return (
    <div className="flex h-full w-full">
      <div
        className={`
          md:-translate-x-5 translate-x-5 z-[9999]
          ${
            isSmall
              ? "w-[80vw] h-[90vh] md:w-[70vw] md:h-[80vh] md:translate-y-5"
              : "w-[90vw] h-[95vh] md:w-[80vw] md:h-[95vh] md:translate-y-14"
          }
          transition-all duration-700 bg-black/80 backdrop-blur-sm 
          border border-white/30 rounded-2xl 
          shadow-[0px_8px_32px_rgba(0,255,255,0.3)] 
          flex overflow-hidden
        `}
      >
        {/* Sidebar - All Visitors */}
        <div className="w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-white border-r border-gray-700 flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-lg font-semibold">Messages</h2>
              <span className="bg-green-600 text-xs px-2 py-1 rounded-full">
                {filteredChats.length}
              </span>
            </div>

            <div className="relative">
              <FiSearch
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type="text"
                placeholder="Search visitors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-800/50 text-white placeholder-gray-400 pl-10 pr-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-colors"
              />
            </div>
          </div>

          {/* Visitors List */}
          <div className="flex-1 overflow-y-auto p-2">
            {isChatsLoading ? (
              <div className="text-gray-400 text-center py-8">
                <Loader className="animate-spin mx-auto mb-2" size={20} />
                Loading messages...
              </div>
            ) : filteredChats.length === 0 ? (
              <div className="text-gray-400 text-center py-8 text-sm">
                {searchTerm ? "No visitors found" : "No messages yet"}
              </div>
            ) : (
              <div className="space-y-1">
                {filteredChats.map((chat) => (
                  <VisitorItem
                    key={chat._id}
                    chat={chat}
                    isSelected={selectedVisitor === chat.visitorId}
                    onSelect={() => setSelectedVisitor(chat.visitorId)}
                    getVisitorName={getVisitorName}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-3 border-t border-gray-700">
            <div className="text-xs text-gray-400 text-center">
              {filteredChats.length} visitor{filteredChats.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex flex-col flex-1 min-w-0">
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
              {selectedVisitor ? "Replying to visitor" : "Select a conversation"}
            </div>

            <div className="rounded-full w-3 h-3 bg-green-400 animate-pulse shadow-lg"></div>
          </div>

          {/* Messages Area */}
          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto p-4 bg-black/20"
            style={{ scrollbarWidth: "thin" }}
          >
            {!selectedVisitor ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500 font-medium text-center">
                  👋 Select a visitor to view their messages
                </p>
              </div>
            ) : !currentChatMessages || currentChatMessages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-500 font-medium text-center">
                  📨 No messages yet
                  <br />
                  <span className="text-sm text-gray-400">
                    Start the conversation!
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
          {selectedVisitor && (
            <div className="border-t border-gray-200 p-4 bg-gradient-to-r from-gray-900 to-black">
              <div className="flex gap-3">
                <input
                  onChange={(e) => setMessage(e.target.value)}
                  type="text"
                  value={message}
                  placeholder="Type your reply..."
                  className="flex-1 bg-gray-800/90 text-white placeholder-gray-400 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-gray-800 transition-all border border-gray-600"
                  onKeyDown={handleKeyDown}
                  disabled={isSending}
                />

                {isSending ? (
                  <div className="animate-spin text-green-500 px-4 py-2">
                    <Loader />
                  </div>
                ) : (
                  <button
                    onClick={handleSendReply}
                    className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-green-800 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg font-medium"
                    disabled={isSending || !message.trim()}
                  >
                    Reply
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Memoized VisitorItem component
const VisitorItem = React.memo(
  ({ chat, isSelected, onSelect, getVisitorName }) => {
    const lastMessage =
      chat.messages && chat.messages.length > 0
        ? chat.messages[chat.messages.length - 1].content
        : "No messages";

    return (
      <div
        onClick={onSelect}
        className={`group cursor-pointer px-3 py-3 rounded-lg transition-all duration-200 hover:bg-gray-700/70 border border-transparent hover:border-gray-600 ${
          isSelected ? "bg-green-600/20 border-green-500/50 shadow-lg" : ""
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {getVisitorName(chat).charAt(0).toUpperCase()}
          </div>

          <div className="flex-1 min-w-0">
            <h3
              className={`font-medium truncate ${
                isSelected ? "text-green-200" : "text-white"
              }`}
            >
              {getVisitorName(chat).length > 20
                ? `${getVisitorName(chat).substring(0, 20)}...`
                : getVisitorName(chat)}
            </h3>
            <p className="text-gray-400 text-xs truncate max-w-xs">
              {lastMessage.length > 30
                ? `${lastMessage.substring(0, 30)}...`
                : lastMessage}
            </p>
          </div>

          {isSelected && <div className="w-2 h-2 bg-green-500 rounded-full"></div>}
        </div>
      </div>
    );
  }
);

VisitorItem.displayName = "VisitorItem";

export default NithinChatInterface;
