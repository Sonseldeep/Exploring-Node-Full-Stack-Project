const mongoose = require("mongoose");

async function ConnectDb() {
    try {

        await mongoose.connect(process.env.DATABASE_URI);
        console.log(`Connected to database successfully`);

    } 

    catch (error)  {
        console.log(`Error connecting to database`,error);
        
    }
}

module.exports = ConnectDb;