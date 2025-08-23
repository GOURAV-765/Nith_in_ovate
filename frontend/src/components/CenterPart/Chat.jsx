import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { IoClose } from "react-icons/io5";
import { FiMinus, FiSearch, FiUsers } from "react-icons/fi";
import { useChatStore } from "../../store/ChatStore";
import { LuMaximize2 } from "react-icons/lu";

const Chat = ({ setShowMessage }) => {
   const [isSmall, setIsSmall] = useState(true);
   const [message, setMessage] = useState("");
   const [isLoading, setIsLoading] = useState(false);
   const [receiverId, setReceiverId] = useState("2e08b1a3-248e-4078-afdf-771300aba396");
   const [searchTerm, setSearchTerm] = useState("");
   const [sidebarUsers, setSidebarUsers] = useState([]);
   const [usersLoaded, setUsersLoaded] = useState(false);
   
   const { sendMessage, messages, getMessages, getUsersForSideBar } = useChatStore();
   const messagesEndRef = useRef();
   const lastMessageCountRef = useRef(0);
   const loadingUsersRef = useRef(false);

   const userId = localStorage.getItem("userId"); 
   const isAdmin = userId === "2e08b1a3-248e-4078-afdf-771300aba396"; 

   // Memoize filtered users to prevent unnecessary recalculations
   const filteredUsers = useMemo(() => {
      if (!searchTerm) return sidebarUsers;
      const lowerSearch = searchTerm.toLowerCase();
      return sidebarUsers.filter(user => user.toLowerCase().includes(lowerSearch));
   }, [sidebarUsers, searchTerm]);

   // Memoize messages rendering to prevent unnecessary re-renders
   const renderedMessages = useMemo(() => {
      if (!messages || messages.length === 0) return null;

      return messages.map((msgObj, index) => {
         const isOwnMessage = msgObj.sender === userId;

         return (
            <div
               key={`msg-${index}-${msgObj.timestamp || Date.now()}`}
               className={`flex ${isOwnMessage ? "justify-end" : "justify-start"} mb-3`}
            >
               <div
                  className={`px-4 py-2 rounded-2xl max-w-[70%] shadow-md break-words ${
                     isOwnMessage
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-bl-sm"
                        : "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-900 rounded-br-sm"
                  }`}
               >
                  {msgObj.message}
               </div>
            </div>
         );
      });
   }, [messages, userId]);

   // Load messages when receiver changes - with debouncing
   useEffect(() => {
      if (!receiverId) return;
      
      const timeoutId = setTimeout(() => {
         getMessages(receiverId);
      }, 50);

      return () => clearTimeout(timeoutId);
   }, [receiverId, getMessages]);

   // Optimized auto scroll - only when messages actually change
   useEffect(() => {
      const messageCount = messages?.length || 0;
      if (messageCount > lastMessageCountRef.current && messagesEndRef.current) {
         messagesEndRef.current.scrollIntoView({ 
            behavior: "smooth",
            block: "end"
         });
         lastMessageCountRef.current = messageCount;
      }
   }, [messages]);

   // Load users only once for admin with loading state
   useEffect(() => {
      if (!isAdmin || usersLoaded || loadingUsersRef.current) return;
      
      loadingUsersRef.current = true;
      const fetchUsers = async () => {
         try {
            const users = await getUsersForSideBar();
            setSidebarUsers(users || []);
         } catch (error) {
            console.error("Error fetching users:", error);
         } finally {
            setUsersLoaded(true);
            loadingUsersRef.current = false;
         }
      };
      
      fetchUsers();
   }, [isAdmin, usersLoaded, getUsersForSideBar]);

   // Optimized send message with better error handling
   const handleSendMessage = useCallback(async () => {
      const trimmedMessage = message.trim();
      if (!trimmedMessage || isLoading || !receiverId) return;
      
      setIsLoading(true);
      const currentMessage = trimmedMessage;
      setMessage(""); // Clear immediately for better UX
      
      try {
         await sendMessage({ Id: receiverId, msg: currentMessage });
         // Optimized message reload with shorter delay
         setTimeout(() => getMessages(receiverId), 50);
      } catch (error) {
         console.error("Error sending message:", error);
         setMessage(currentMessage); // Restore message on error
      } finally {
         setIsLoading(false);
      }
   }, [message, receiverId, isLoading, sendMessage, getMessages]);

   // Memoize display name to avoid repeated calculations
   const getDisplayName = useCallback((id) => {
      if (id === "2e08b1a3-248e-4078-afdf-771300aba396") return "Nithin";
      return id.length > 30 ? `${id.substring(0, 30)}...` : id;
   }, []);

   // Memoize user selection handler
   const handleUserSelect = useCallback((userId) => {
      setReceiverId(userId);
   }, []);

   // Memoize search handler
   const handleSearchChange = useCallback((e) => {
      setSearchTerm(e.target.value);
   }, []);

   // Memoize key handler
   const handleKeyDown = useCallback((e) => {
      if (e.key === "Enter" && !e.shiftKey) {
         e.preventDefault();
         handleSendMessage();
      }
   }, [handleSendMessage]);

   return (
      <div className="flex h-full w-full">
         <div
            className={`
                md:-translate-x-5 translate-x-5 z-[9999]
              w-[80vw] h-[90vh]
              md:${isSmall 
                ? (isAdmin ? "w-[80vw] h-[90vh]" : "w-[53vw] h-[70vh]")
                : (isAdmin ? "w-[90vw] h-[95vh] translate-y-14" : "w-[70vw] h-[95vh] translate-y-14")}
              transition-all duration-700 bg-black/80 backdrop-blur-sm border border-white/30 rounded-2xl shadow-[0px_8px_32px_rgba(0,255,255,0.3)] flex overflow-hidden
            `}
         >
            {/* Sidebar - Only render if admin */}
            {isAdmin && (
               <div className="w-72 bg-gradient-to-b from-gray-900 to-gray-800 text-white border-r border-gray-700 flex flex-col h-full">
                  {/* Header */}
                  <div className="p-4 border-b border-gray-700">
                     <div className="flex items-center gap-2 mb-3">
                        <FiUsers className="text-blue-400" size={20} />
                        <h2 className="text-lg font-semibold">Users</h2>
                        <span className="bg-blue-600 text-xs px-2 py-1 rounded-full">
                           {filteredUsers.length}
                        </span>
                     </div>
                     
                     <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                        <input
                           type="text"
                           placeholder="Search users..."
                           value={searchTerm}
                           onChange={handleSearchChange}
                           className="w-full bg-gray-800/50 text-white placeholder-gray-400 pl-10 pr-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                        />
                     </div>
                  </div>

                  {/* Users List */}
                  <div className="flex-1 overflow-y-auto p-2">
                     {filteredUsers.length === 0 ? (
                        <div className="text-gray-400 text-center py-8 text-sm">
                           {!usersLoaded ? "Loading users..." : searchTerm ? "No users found" : "No users available"}
                        </div>
                     ) : (
                        <div className="space-y-1">
                           {filteredUsers.map((user, index) => (
                              <UserItem
                                 key={`user-${user}`}
                                 user={user}
                                 receiverId={receiverId}
                                 onSelect={handleUserSelect}
                              />
                           ))}
                        </div>
                     )}
                  </div>

                  {/* Footer */}
                  <div className="p-3 border-t border-gray-700">
                     <div className="text-xs text-gray-400 text-center">
                        {filteredUsers.length} users available
                     </div>
                  </div>
               </div>
            )}
            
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
                     Chat with {getDisplayName(receiverId)}
                  </div>
                  
                  <div className="rounded-full w-3 h-3 bg-green-400 animate-pulse shadow-lg"></div>
               </div>

               {/* Messages Area */}
               <div className="flex-1 overflow-y-auto p-4 bg-black/20" style={{ scrollbarWidth: 'thin' }}>
                  {!messages || messages.length === 0 ? (
                     <div className="flex items-center justify-center h-full">
                        <p className="text-gray-500 font-medium text-center">
                           💬 No messages yet<br />
                           <span className="text-sm text-gray-400">Start the conversation!</span>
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
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

// Memoized UserItem component to prevent unnecessary re-renders
const UserItem = React.memo(({ user, receiverId, onSelect }) => {
   const isSelected = receiverId === user;
   
   return (
      <div
         onClick={() => onSelect(user)}
         className={`group cursor-pointer px-3 py-3 rounded-lg transition-all duration-200 hover:bg-gray-700/70 border border-transparent hover:border-gray-600 ${
            isSelected 
               ? "bg-blue-600/20 border-blue-500/50 shadow-lg" 
               : ""
         }`}
      >
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
               {user.charAt(0).toUpperCase()}
            </div>
            
            <div className="flex-1 min-w-0">
               <h3 className={`font-medium truncate ${
                  isSelected ? "text-blue-200" : "text-white"
               }`}>
                  {user.length > 20 ? `${user.substring(0, 20)}...` : user}
               </h3>
               <p className="text-gray-400 text-xs">
                  Click to chat
               </p>
            </div>
            
            {isSelected && (
               <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            )}
         </div>
      </div>
   );
});

UserItem.displayName = 'UserItem';

export default Chat;