 // here are be the require dotenv file :
require('dotenv').config();
 

// here are be the require express : 
const app = require('./src/App');
const connectDB = require("./src/db/db")

connectDB();


// here are be the listen the file to be run the port number 300 :
app.listen(3000 , () =>{
    console.log("Port are running on 3000");
})

