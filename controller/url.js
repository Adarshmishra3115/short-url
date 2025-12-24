const express = require("express");
const shortid = require('shortid');
const URL = require("../model/url");

async function handleNewShortIdgenerate(req,res){
    const body = req.body;
    const shortId = shortid();
    if(!body.url) 
        return res.status(400).json({error : "url is required"});
    await URL.create({
        shortId : shortId,
        redirectURL : body.url,
        visitHistory : [],
    })
    return res.render("home",{shortId : shortId});
}

async function handleGetAnalytics(req,res){
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});

    return res.end({totalclick : result.visitHistory.length, analytics : result.visitHistory});
}

module.exports = {
    handleNewShortIdgenerate,
    handleGetAnalytics,
};