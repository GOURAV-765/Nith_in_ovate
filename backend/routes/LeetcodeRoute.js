const express = require('express');
const router = express.Router();
const { getLeetcodeData } = require('../controller/LeetcodeData');

router.get('/leetcode/:username', getLeetcodeData);

module.exports = router;