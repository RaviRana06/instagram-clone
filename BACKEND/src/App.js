// here are be the require  express 
const express = require('express');
// here are be the require multer for the use multer :
const multer = require('multer');
const uploadFile = require('./services/storage.service')
// here are be the save url for image data : 
const postModel = require('./models/post.model')
const cors = require("cors")

// here are be the create app instance : 
const app = express();
app.use(cors());
app.use(express.json());


// here are be the use multer for  the store image type of data : 
const upload = multer({storage : multer.memoryStorage()})

// here are be the create a api for post :
app.post('/create-post', upload.single("image"), async  (req , res) =>{ 
    const result = await uploadFile(req.file.buffer)
 
    // here are be the store the post model : 
    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })

      console.log(result)

    // and then here are be the return  the result : 
     return res.status(201).json({
        message : "post cerated successfully",
        post
     })
})

// here are be the create a one more api that is get api : 
app.get('/posts' , async  (req , res) =>{
    //  here are be the fist want to be know waht is id of the of the post :
    const posts = await postModel.find();

    // here are be the request to be the get the data for the create  :
    res.status(200).json({
        message : "all posts fetched successfully",
        posts 
    })
}) 




module.exports  = app