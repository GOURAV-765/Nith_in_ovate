const express = require("express");
const {
   sendMessageToNithin,
   getNithinChatHistory,
   replyToVisitor,
   getAllChats,
} = require("../controller/NithinChat");

const router = express.Router();

// Send message to Nithin
router.post("/send", sendMessageToNithin);

// Get chat history for a visitor
router.get("/history/:visitorId", getNithinChatHistory);

// Reply to visitor (Admin only)
router.post("/reply", replyToVisitor);

// Get all chats (Admin only)
router.get("/all", getAllChats);

module.exports = router;
