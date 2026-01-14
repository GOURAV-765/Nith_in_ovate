import { create } from "zustand";
import axios from "axios";

const BASE_URL = process.env.NODE_ENV === 'development'
   ? "http://localhost:4000/api"
   :"https://nith-in-ovate.onrender.com/api";

// Dummy LeetCode data for instant page load
const DUMMY_LEETCODE_DATA = {
  leetcodeCalender: "{}",
  recentSubmission: [
    { id: 1, title: "Insert Interval", statusDisplay: "ac", lang: "javascript" },
    { id: 2, title: "Total Waviness of Numbers in Range I", statusDisplay: "ac", lang: "javascript" },
    { id: 3, title: "Linked List Cycle", statusDisplay: "ac", lang: "javascript" },
  ],
  ranking: 125432,
  submissions: [
    { count: 321, difficulty: "All" },
    { count: 122, difficulty: "Easy" },
    { count: 180, difficulty: "Medium" },
    { count: 19, difficulty: "Hard" },
  ],
};

export const useLeetcodeStore = create((set, get) => ({
  leetcodeCalender: DUMMY_LEETCODE_DATA.leetcodeCalender,
  recentSubmission: DUMMY_LEETCODE_DATA.recentSubmission,
  ranking: DUMMY_LEETCODE_DATA.ranking,
  submissions: DUMMY_LEETCODE_DATA.submissions,
  fetchSubmissionDetails: async (username = "Nithin0620") => {
    try {
      const response = await axios.get(`${BASE_URL}/leetcode/${username}`);
      set({ leetcodeCalender: response.data.user.matchedUser.submissionCalendar });
      set({ submissions: response.data.user.matchedUser.submitStats.totalSubmissionNum });
      set({ ranking: response.data.user.matchedUser.profile.ranking });
      set({ recentSubmission: response.data.user.recentSubmissionList });
    } catch (e) {
      console.log("Using dummy LeetCode data - API error");
    }
  }
}));

