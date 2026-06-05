const mongoose = require("mongoose")

require("dotenv").config();

exports.dbConnect = ()=>{
   mongoose.connect(process.env.DATABASE_URL)
   .then(()=>console.log("DataBase connected Successfully"))
   .catch((e)=>{
      console.log("DataBase connection failed (offline mode):", e.message);
      // process.exit(1);
   })
}
