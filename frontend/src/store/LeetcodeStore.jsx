import { create } from "zustand";
import axios from "axios";

const BASE_URL = process.env.NODE_ENV === 'development'
  ? "http://localhost:4000/api"
  : "/api";

export const useLeetcodeStore = create((set, get) => ({
  leetcodeCalender:"{}",
  recentSubmission:[],
  ranking:0,
  submissions:[],
  fetchSubmissionDetails: async (username = "Nithin0620") => {
    try {
      const response = await axios.get(`${BASE_URL}/leetcode/${username}`);
      // console.log("response of leetcode",response)
      set({leetcodeCalender:response.data.user.matchedUser.submissionCalendar});
      set({submissions:response.data.user.matchedUser.submitStats.totalSubmissionNum});
      set({ranking:response.data.user.matchedUser.profile.ranking});
      set({recentSubmission:response.data.user.recentSubmissionList});
      // console.log("Data is:", response.data.user.recentSubmissionList);
    } catch (e) {
      // console.log(e);
    }
  }
}));
