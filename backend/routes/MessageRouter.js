const express = require("express")

const router = express.Router();

const {sendMessage,getMessages} = require("../controller/Message");

router.post("/sendmessage",sendMessage);
router.get("/getmessages",getMessages);


module.exports = router;