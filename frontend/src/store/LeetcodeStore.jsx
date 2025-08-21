import { create } from "zustand";
import axios from "axios";

export const useLeetcodeStore = create((set, get) => ({
  leetcodeCalender:"",
  recentSubmission:[],
  ranking:0,
  submissions:[],
  fetchSubmissionDetails: async (username = "Nithin0620") => {
    try {
      const response = await axios.get(`http://localhost:4000/api/leetcode/${username}`);
      set({leetcodeCalender:response.data.user.matchedUser.submissionCalendar});
      set({submissions:response.data.user.matchedUser.submitStats.totalSubmissionNum});
      set({ranking:response.data.user.matchedUser.profile.ranking});
      set({recentSubmission:response.data.user.recentSubmissionList});
      // console.log("Data is:", response.data.user.recentSubmissionList);
    } catch (e) {
      console.log(e);
    }
  }
}));
