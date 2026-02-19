const express = require("express");
const {
   sendContactMessage,
   getAllContactMessages,
   getContactMessage,
   updateContactStatus,
   deleteContactMessage,
} = require("../controller/Contact");

const router = express.Router();

// Send contact message
router.post("/send", sendContactMessage);

// Get all contact messages (Admin only)
router.get("/all", getAllContactMessages);

// Get specific contact message
router.get("/:id", getContactMessage);

// Update contact message status
router.put("/:id/status", updateContactStatus);

// Delete contact message
router.delete("/:id", deleteContactMessage);

module.exports = router;
