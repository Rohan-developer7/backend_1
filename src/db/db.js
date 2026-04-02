const mongoose = require("mongoose");

async function connectDB(){
await mongoose.connect("mongodb+srv://mernuser12:mernuser12@cluster0.0ahdhlx.mongodb.net/backend_intership");
console.log("connected to database...");
}

module.exports = connectDB;