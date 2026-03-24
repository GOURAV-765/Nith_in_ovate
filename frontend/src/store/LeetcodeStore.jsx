import { create } from "zustand";
import axios from "axios";

const BASE_URL = process.env.NODE_ENV === 'development'
   ? "http://localhost:5000/api"
   :"https://nith-in-ovate.onrender.com/api";

// Dummy LeetCode data for instant page load
const DUMMY_LEETCODE_DATA = {
  leetcodeCalender: "{}",
  recentSubmission: [
    { title: "Insert Interval", titleSlug: "insert-interval", statusDisplay: "Accepted", lang: "cpp" },
    { title: "Total Waviness of Numbers in Range I", titleSlug: "total-waviness-of-numbers-in-range-i", statusDisplay: "Accepted", lang: "cpp" },
    { title: "Average of Levels in Binary Tree", titleSlug: "average-of-levels-in-binary-tree", statusDisplay: "Accepted", lang: "cpp" },
    { title: "Linked List Cycle", titleSlug: "linked-list-cycle", statusDisplay: "Accepted", lang: "cpp" },
    { title: "Binary Tree Level Order Traversal", titleSlug: "binary-tree-level-order-traversal", statusDisplay: "Accepted", lang: "cpp" },
  ],
  ranking: 418662,
  submissions: [
    { count: 303, submissions: 493, difficulty: "All" },
    { count: 119, submissions: 190, difficulty: "Easy" },
    { count: 168, submissions: 275, difficulty: "Medium" },
    { count: 16, submissions: 28, difficulty: "Hard" },
  ],
  totalSubmissions: [
    { count: 321, submissions: 726, difficulty: "All" },
    { count: 122, submissions: 253, difficulty: "Easy" },
    { count: 180, submissions: 425, difficulty: "Medium" },
    { count: 19, submissions: 48, difficulty: "Hard" },
  ],
  userProfile: {
    username: "Nithin0620",
    realName: "Nithin",
    starRating: 2.5,
    countryName: "India",
    school: "Maharaja Surajmal Institute of Technology",
    skillTags: ["c++", "c"],
    userAvatar: "https://assets.leetcode.com/users/Nithin0620/avatar_1732956956.png",
  }
};

export const useLeetcodeStore = create((set, get) => ({
  leetcodeCalender: DUMMY_LEETCODE_DATA.leetcodeCalender,
  recentSubmission: DUMMY_LEETCODE_DATA.recentSubmission,
  ranking: DUMMY_LEETCODE_DATA.ranking,
  submissions: DUMMY_LEETCODE_DATA.submissions,
  totalSubmissions: DUMMY_LEETCODE_DATA.totalSubmissions,
  userProfile: DUMMY_LEETCODE_DATA.userProfile,
  fetchSubmissionDetails: async (username = "Nithin0620") => {
    try {
      
      const response = await axios.get(`${BASE_URL}/leetcode/${username}`);
      set({ leetcodeCalender: response.data.user.matchedUser.submissionCalendar });
      set({ submissions: response.data.user.matchedUser.submitStats.acSubmissionNum });
      set({ ranking: response.data.user.matchedUser.profile.ranking });
      set({ recentSubmission: response.data.user.recentSubmissionList });
    } catch (e) {
      console.log("Using dummy LeetCode data - API error");
    }
  }
}));

