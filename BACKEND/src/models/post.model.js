// here are be the require mongoose :
const mongoose = require('mongoose')


// here are be the create a post schema :
const postSchems = new mongoose.Schema({
    image: String,
    caption: String
})

const postModel = mongoose.model("post" , postSchems)


module.exports = postModel;