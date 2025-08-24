import { create } from "zustand";
import axios from "axios";

const BASE_URL = process.env.NODE_ENV === 'development'
  ? "http://localhost:4000/api"
  : "/api";
const userId = localStorage.getItem("userId") || null;
export const useBackendStore = create((set, get) => ({
  totalProfileViews: 0,
  online: 0,
  AiMessages: [],

  addProfileVisitor: async () => {
    try {
      const response = await axios.put(`${BASE_URL}/visitor/addvisitor`, {
        userId,
      });
      // console.log("response", response);
      set({ totalProfileViews: response.data.data.noOfVisitors });
      if (userId === null) localStorage.setItem("userId", response.data.uuid);
    } catch (e) {
      // console.log(e);
    }
  },

   askAI: async ({ msg }) => {
      try {
         // console.log("see the data",
         //   {message: msg,
         //   userId: localStorage.getItem("userId"),
         // })
         set({
            AiMessages:[
               ...get().AiMessages,
               {User:msg}
            ]
         })
         const response = await axios.post(`${BASE_URL}/ai/airequest`, {
         message: msg,
         userId: localStorage.getItem("userId"),
         });

         // console.log("response",response)
         
         set({
            AiMessages: [
               ...get().AiMessages,
               { ai: response.data.AiResponse },
            ],
         });
         if(response){
            return true;
         }
      } catch (e) {
         // console.log(e);
      }
   },
   getPreviosReq : async()=>{
      try{
         // console.log({userId: localStorage.getItem("userId")})
         const response = await axios.get(`${BASE_URL}/ai/getpreviousrequests/${localStorage.getItem("userId")}`);

         // console.log("response",response)
         
         if(response.data.data[0]){
            set({AiMessages:response.data.data[0].message});
         }
         // console.log("Ai Message:",get().AiMessages)
         if(response){
            return true;
         }
      } 
      catch (e) {
         // console.log(e);
      }
   }
}));
