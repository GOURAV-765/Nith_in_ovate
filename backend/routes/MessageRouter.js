const express = require("express")

const router = express.Router();

const {sendMessage,getMessages,getUserForSideBar} = require("../controller/Message");

router.post("/sendmessage",sendMessage);
router.post('/getmessages', getMessages);
router.get('/getuserforsidebar', getUserForSideBar);


module.exports = router;