const express = require("express");

const router = express.Router();

const {handleNewShortIdgenerate,handleGetAnalytics} = require("../controller/url");

router.post("/",handleNewShortIdgenerate);

router.get("/analytics/:shortId", handleGetAnalytics);

module.exports = router;