const express = require('express');//helps creting server or you can say must for creating the server. and give power of get, post, delete etc..
const postModele = require('./models/post.model');
const multer = require('multer');// midelware that helps uploading files/form data
const uploadFunction = require('./sevices/storage.service');
const connectDB = require('./db/db');


const app = express();// app is an instance of the express so that it can use get and post and other methods.

app.use(express.json());//midelware that helps in converting json to js objects(redable/usable things).
const upload = multer({
    storage: multer.memoryStorage()
});




app.post("/create-post", upload.single("Image"), async(req, res)=>{
try {
    if (!req.file) {
    return res.status(400).json({
        message: "Image is required"
    });
}

    const imageURL = await uploadFunction(req.file.buffer);
    console.log(imageURL);
    

    await postModele.create({
        Image:imageURL,
        caption:req.body.caption
    })


    res.status(201).json({
        message:"post created sucsessfully."
        
    })
    } catch(error){
    console.error(error);

    res.status(500).json({
        message: "Internal Server Error"
    });
}
})

app.get("/posts", async (req, res) => {
    try {

        const posts = await postModele.find();

        res.status(200).json({
            message: "Posts fetched successfully",
            posts
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Internal Server Error"
        });

    }
});


module.exports = app;