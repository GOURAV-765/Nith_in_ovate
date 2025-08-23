const express = require("express")

const router = express.Router();

const {AiChat,getPreviosRequests} = require("../controller/AiChat");

router.post("/airequest",AiChat);
router.get("/getpreviousrequests/:userId",getPreviosRequests);


module.exports = router;