const express = require("express");
const app = express();
const PORT = 8001;
const URL = require("./model/url");
const userRoute = require("./routes/url");
const staticRouter = require("./routes/staticRouter");
const path = require("path");

app.use(express.urlencoded({ extended: true }));



app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

const {connectMongoDb} = require("./connection");
app.use(express.json());
app.use("/url",userRoute);
app.use("/",staticRouter);

app.get("/test", async(req,res)=>{
    const allUrls = await URL.find({});
    return res.render("home",{
        urls : allUrls,
        
    });
});



app.get("/:shortId",async (req,res) => {
    const shortId = req.params.shortId;
   const entry = await URL.findOneAndUpdate(
        {
            shortId,
        },
        {
            $push:{
                visitHistory :{timestamp : Date.now()},
            },
        }
    );
    res.redirect(entry.redirectURL);

});



connectMongoDb("mongodb://127.0.0.1:27017/short-url");

app.listen(PORT, ()=>console.log(`Server started at PORT = ${PORT}`));
