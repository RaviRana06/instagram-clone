// here are  be the require the mongoose for the connect data base :
const mongoose = require('mongoose')

//here are be create a function for the connect database :

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
}

module.exports = connectDB;
