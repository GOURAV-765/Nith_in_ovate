import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const BASE_URL = process.env.NODE_ENV === 'development'
   ? "http://localhost:5000/api"
   :"https://nith-in-ovate.onrender.com/api";

// Dummy chat data for instant load
const DUMMY_CHAT_DATA = {
  messages: [],
  users: [
    { _id: "user1", username: "John Doe", email: "john@example.com", profilePic: "", lastMessage: "Hey! How are you?" },
    { _id: "user2", username: "Jane Smith", email: "jane@example.com", profilePic: "", lastMessage: "Looking forward to our discussion" },
    { _id: "user3", username: "Mike Johnson", email: "mike@example.com", profilePic: "", lastMessage: "Thanks for the update!" },
  ],
  selectedUser: null,
  onlineUsers: ["user1"],
};

export const useChatStore = create((set, get) => ({
   messages: DUMMY_CHAT_DATA.messages,
   users: DUMMY_CHAT_DATA.users,
   selectedUser: DUMMY_CHAT_DATA.selectedUser,
   isUsersLoading: false,
   isMessagesLoading: false,
   chatSelected: false,
   socket: null,
   onlineUsers: DUMMY_CHAT_DATA.onlineUsers,

   getUsers: async () => {
      set({ isUsersLoading: true });
      try {
         const response = await axios.get(
         `${BASE_URL}/messages/getusersforsidebar`
         );
         if (response.data.success) {
         set({ users: response.data.data });
         }
      } catch (e) {
         console.log("Using dummy users - API error");
         toast.error(e.response?.data?.message || "Failed to fetch users");
      } finally {
         set({ isUsersLoading: false });
      }
   },

   getMessages: async ( Id ) => {
      set({ isMessagesLoading: true });
      try {
         const response = await axios.post(`${BASE_URL}/message/getmessages`, {
            senderId: localStorage.getItem("userId"),
            receiverId: Id,
         });

         if (response?.data?.success) {
         set({ messages: response.data.data });
         }
      } catch (e) {
         console.log("Using dummy messages - API error");
         toast.error("Error retrieving chats");
         toast.error(e.response?.data?.message || "Something went wrong");
      } finally {
         set({ isMessagesLoading: false });
      }
   },

   // Listen for new incoming messages
   subscribeToMessages: () => {
      const { selectedUser, socket } = get();

      if (!socket || !selectedUser) return;

      socket.off("newMessage");

      socket.on("newMessage", (newMessage) => {
        const userId = localStorage.getItem("userId");
        const isMessageForCurrentChat =
          (newMessage.sender === selectedUser && newMessage.receiver === userId) ||
          (newMessage.sender === userId && newMessage.receiver === selectedUser);

        if (isMessageForCurrentChat) {
          set({ messages: [...get().messages, newMessage] });
        } else {
          toast.success("You have a new Message.");
        }
      });
   },

   unsubscribeFromMessages: () => {
      const { socket } = get();
      if (socket) {
         socket.off("newMessage");
      }
   },

   sendMessage: async ({ Id, msg }) => {
      try {
         const response = await axios.post(`${BASE_URL}/message/sendmessage`, {
            senderId: localStorage.getItem("userId"),
             senderEmail:"",
             receiverEmail:"",
            receiverId: Id,
            message:msg
         });
         if(response.data.success){
            return true;
         }

         set({ messages: [...get().messages, response.data.data] });
      } catch (e) {
         toast.error("Failed to send message");
      }
   },

   // Select chat user
   setSelectedUser: (userId) => {
      set({
         selectedUser: userId,
      });
   },

   getUsersForSideBar : async()=>{
      try{
         const response = await axios.get(`${BASE_URL}/message/getuserforsidebar`);
         const users  = response.data.data;
         set({users:users});
         return users;
      }
      catch(e){
         console.log("Using dummy sidebar users - API error");
         return get().users; // Return dummy data
      }
   },

   connectSocket: () => {
      const userId = localStorage.getItem("userId");
      if (!userId || get().socket?.connected) {
         // console.log("[ChatStore] Socket already connected or no userId");
         return;
      }

      try {
         const socketUrl = process.env.NODE_ENV === "development"
            ? "http://localhost:5000"
            : "https://nith-in-ovate.onrender.com";
         
         // console.log("[ChatStore] Attempting to connect to:", socketUrl);
         // console.log("[ChatStore] User ID:", userId);
         
         const socket = io(socketUrl, {
            query: { userId },
            withCredentials: true,
            reconnection: true,
            reconnectionDelay: 1000,
            reconnectionAttempts: 5,
         });

         socket.on("connect", () => {
            // console.log("[ChatStore] ✅ Socket connected with ID:", socket.id);
         });

         socket.on("connect_error", (error) => {
            // console.log("[ChatStore] ⚠️  Connection error:", error.message);
         });

         socket.on("disconnect", (reason) => {
            // console.log("[ChatStore] ❌ Socket disconnected:", reason);
         });

         set({ socket });

         socket.on("getOnlineUsers", (userIds) => {
            // console.log("[ChatStore] Online users:", userIds);
            set({ onlineUsers: userIds });
         });

         socket.on("newNotification", () => {
            toast.success("You have a new notification");
         });
      } catch(e) {
         // console.log("[ChatStore] ❌ Socket connection error:", e);
      }
   },

   disconnectSocket: () => {
      if (get().socket?.connected) get().socket.disconnect();
   },
}));

