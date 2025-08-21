const { LeetCode } = require("leetcode-query");

exports.getLeetcodeData = async (req, res) => {
   const username = req.params.username;
   const leetcode = new LeetCode();

   try {
      const user = await leetcode.user(username);
      // console.log("user he ye",user);
      // let submissions = await leetcode.submissions({ username, limit: 5 });

      // Defensive: always return an array
      // if (!Array.isArray(submissions)) {
      //    submissions = [];
      // }

      res.json({ user });
   } catch (error) {
      res.status(500).json({ error: error.message });
   }
}