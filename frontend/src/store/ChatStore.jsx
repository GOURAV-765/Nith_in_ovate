import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";



const BASE_URL = process.env.NODE_ENV === 'development'
  ? "http://localhost:4000/api"
  : "/api";

export const useChatStore = create((set, get) => ({
   messages: [],
   users: [],
   selectedUser: null,
   isUsersLoading: false,
   isMessagesLoading: false,
   chatSelected: false,
   socket: null,
   onlineUsers: [],
   users:[],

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
         toast.error(e.response?.data?.message || "Failed to fetch users");
      } finally {
         set({ isUsersLoading: false });
      }
   },

   getMessages: async ( Id ) => {
      set({ isMessagesLoading: true });
      try {
         // console.log("base" , BASE_URL)
         const response = await axios.post(`${BASE_URL}/message/getmessages`, {
            senderId: localStorage.getItem("userId"),
            receiverId: Id,
         });

         console.log("response get messgae,",response)

         if (response?.data?.success) {
         set({ messages: response.data.data });
         }
      } catch (e) {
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

      socket.off("newMessage"); // Prevent duplicate listeners

      socket.on("newMessage", (newMessage) => {
        // newMessage.sender and newMessage.receiver are user IDs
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
         console.log("response sen message,",response)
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
         console.log("users",users);
         set({users:users});

         return users;
      }
      catch(e){
         console.log(e);
         return [];
      }
   },



   connectSocket: () => {
      const userId = localStorage.getItem("userId");
      if (!userId || get().socket?.connected) return;

      const socket = io(
         process.env.REACT_APP_MODE === "development"
         ? "http://localhost:4000"
         :"http://localhost:4000",
         {
         query: { userId },
         withCredentials: true,
         }
      );

      set({ socket });

      socket.on("getOnlineUsers", (userIds) => {
         set({ onlineUsers: userIds });
      });

      socket.on("newNotification", () => {
         toast.success("You have a new notification");
      });
   },

   disconnectSocket: () => {
      if (get().socket?.connected) get().socket.disconnect();
   },
}));
