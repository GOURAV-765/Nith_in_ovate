import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

const BASE_URL = process.env.NODE_ENV === 'development'
   ? "http://localhost:5000/api"
   : "https://nith-in-ovate.onrender.com/api";

export const useNithinChatStore = create((set, get) => ({
   chats: [],
   selectedVisitor: null,
   isChatsLoading: false,
   isSending: false,

   // Fetch all chats for Nithin
   getAllChats: async () => {
      set({ isChatsLoading: true });
      try {
         const response = await axios.get(`${BASE_URL}/nithin-chat/all`);
         if (response.data.success) {
            set({ chats: response.data.data });
            return response.data.data;
         }
      } catch (error) {
         console.log("Error fetching chats:", error);
         toast.error("Failed to load chats");
      } finally {
         set({ isChatsLoading: false });
      }
   },

   // Fetch specific visitor's chat history
   getChatHistory: async (visitorId) => {
      try {
         const response = await axios.get(
            `${BASE_URL}/nithin-chat/history/${visitorId}`
         );
         if (response.data.success) {
            return response.data.data;
         }
      } catch (error) {
         console.log("Error fetching chat history:", error);
      }
   },

   // Send reply to visitor
   sendReply: async (visitorId, message) => {
      set({ isSending: true });
      try {
         const response = await axios.post(`${BASE_URL}/nithin-chat/reply`, {
            visitorId,
            message,
         });
         if (response.data.success) {
            toast.success("Reply sent successfully");
            // Update chats
            await get().getAllChats();
            return true;
         }
      } catch (error) {
         console.log("Error sending reply:", error);
         toast.error("Failed to send reply");
      } finally {
         set({ isSending: false });
      }
   },

   // Set selected visitor
   setSelectedVisitor: (visitorId) => {
      set({ selectedVisitor: visitorId });
   },

   // Clear chats
   clearChats: () => {
      set({ chats: [], selectedVisitor: null });
   },
}));
