import { create } from "zustand";
import axios from "axios";

const BASE_URL = process.env.NODE_ENV === 'development'
   ? "http://localhost:5000/api"
   :"https://nith-in-ovate.onrender.com/api";

const userId = localStorage.getItem("userId") || null;

// Dummy data for instant rendering
const DUMMY_BACKEND_DATA = {
   totalProfileViews: 238,
   online: 1,
   AiMessages: [],
};

export const useBackendStore = create((set, get) => ({
   totalProfileViews: DUMMY_BACKEND_DATA.totalProfileViews,
   online: DUMMY_BACKEND_DATA.online,
   AiMessages: DUMMY_BACKEND_DATA.AiMessages,
   isResponseComing: true,

   addProfileVisitor: async () => {
      try {
         // console.log("++++++++++++++++++",BASE_URL);
         const response = await axios.put(`${BASE_URL}/visitor/addvisitor`, {
            userId,
         });
         set({ totalProfileViews: response.data.data.noOfVisitors });
         if(get().totalProfileViews === 0) set({totalProfileViews: 1});
         if (userId === null) localStorage.setItem("userId", response.data.uuid);
      } catch (e) {
         console.log("Using dummy profile views - API error");
      }
   },

   askAI: async ({ msg }) => {
      try {
         set({
            AiMessages: [
               ...get().AiMessages,
               { User: msg }
            ],
            isResponseComing: true
         })

         let timeoutId = null;
         
         // Set response coming to false after 4 seconds
         timeoutId = setTimeout(() => {
            set({ isResponseComing: false });
         }, 3000);

         // Create the actual API request
         // console.log(BASE_URL);
         const response = await axios.post(`${BASE_URL}/ai/airequest`, {
            message: msg,
            userId: localStorage.getItem("userId"),
         });

         // Clear timeout if API responded
         if (timeoutId) clearTimeout(timeoutId);

         // Set response coming back to true when response arrives
         set({ isResponseComing: true });

         if (response && response.data) {
            set({
               AiMessages: [
                  ...get().AiMessages,
                  { ai: response.data.AiResponse },
               ],
            });
            return true;
         }
      } catch (e) {
         set({ isResponseComing: true });
         console.log("AI error:", e);
      }
   },
   getPreviosReq: async () => {
      try {
         const response = await axios.get(`${BASE_URL}/ai/getpreviousrequests/${localStorage.getItem("userId")}`);

         if (response.data.data[0]) {
            set({ AiMessages: response.data.data[0].message });
         }
         if (response) {
            return true;
         }
      }
      catch (e) {
         console.log("Using dummy AI messages - API error");
      }
   }
}));

