const express = require("express")

const router = express.Router();

const {AddVisitors,removeOnline} = require("../controller/Visitor");

router.put("/addvisitor",AddVisitors);
router.put("/removeonline",removeOnline);


module.exports = router;