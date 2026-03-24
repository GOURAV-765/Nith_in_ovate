const { LeetCode } = require("leetcode-query");

exports.getLeetcodeData = async (req, res) => {
   const username = req.params.username;
   const leetcode = new LeetCode();

   try {
      const user = await leetcode.user(username);
      console.log("user he ye",user);
      
      let submissions = [];
      try {
         const result = await leetcode.submissions({ username, limit: 5 });
         console.log("submission result:", result);
         
         // Handle different possible response structures
         if (result && result.submissionList && Array.isArray(result.submissionList.submissions)) {
            submissions = result.submissionList.submissions;
         } else if (result && result.submissions && Array.isArray(result.submissions)) {
            submissions = result.submissions;
         } else if (Array.isArray(result)) {
            submissions = result;
         }
         console.log("submission fetched:", submissions);
      } catch (submissionError) {
         console.log("Error fetching submissions:", submissionError.message);
      }

      if (!Array.isArray(submissions)) {
         submissions = [];
      }

      res.json({ user, recentSubmissionList: submissions });
   } catch (error) {
      res.status(500).json({ error: error.message });
   }
}