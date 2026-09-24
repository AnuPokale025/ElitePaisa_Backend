const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

const connectdb =async()=>{
    await mongoose.connect(process.env.MONGO_URL).then (()=>{
        console.log("Mongodb is connected");
    }).catch(()=>{
    console.error("Mongodb is not connected ");
    })
}

module.exports = connectdb;