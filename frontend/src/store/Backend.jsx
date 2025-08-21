import { create } from "zustand";
import axios from "axios";

const BASE_URL = "http://localhost:4000/api";
const userId = localStorage.getItem("userId") || null;

export const useBackendStore = create((set, get) => ({
   totalProfileViews: 0,
   online: 0,

   addProfileVisitor: async () => {
      try {
         const response = await axios.put(`${BASE_URL}/visitor/addvisitor`, { userId });
         console.log("response", response);
         set({ totalProfileViews: response.data.data.noOfVisitors });
         if (userId === null) localStorage.setItem("userId", response.data.uuid);
      } catch (e) {
         console.log(e);
      }
   },
   
}));