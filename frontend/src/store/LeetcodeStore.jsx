import { create } from "zustand";
import axios from "axios";

const BASE_URL = process.env.NODE_ENV === 'development'
   ? "http://localhost:5000/api"
   :"https://nith-in-ovate.onrender.com/api";

// Dummy LeetCode data for instant page load
const DUMMY_LEETCODE_DATA = {
  leetcodeCalender: "{}",
  recentSubmission: [
    { title: "64. Minimum Path Sum", titleSlug: "minimum-path-sum", statusDisplay: "Accepted", lang: "cpp", timestamp: "1769169000" },
    { title: "64. Minimum Path Sum", titleSlug: "minimum-path-sum", statusDisplay: "Time Limit Exceeded", lang: "cpp", timestamp: "1769151300" },
    { title: "1932. Merge BSTs to Create Single BST", titleSlug: "merge-bsts-to-create-single-bst", statusDisplay: "Accepted", lang: "cpp", timestamp: "1769089500" },
    { title: "173. Binary Search Tree Iterator", titleSlug: "binary-search-tree-iterator", statusDisplay: "Accepted", lang: "cpp", timestamp: "1769049000" },
    { title: "64. Minimum Path Sum", titleSlug: "minimum-path-sum", statusDisplay: "Time Limit Exceeded", lang: "cpp", timestamp: "1758081600" },
  ],
  ranking: 418662,
  submissions: [
    { count: 315, submissions: 493, difficulty: "All" },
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
      // Use dummy data if recentSubmissionList is empty
      if (response.data.user.recentSubmissionList && response.data.user.recentSubmissionList.length > 0) {
        set({ recentSubmission: response.data.user.recentSubmissionList });
      }
    } catch (e) {
      console.log("Using dummy LeetCode data - API error");
    }
  }
}));

