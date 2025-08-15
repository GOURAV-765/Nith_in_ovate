const { timeStamp } = require("console")
const mongoose = require("mongoose")

const aiChatSchema = new mongoose.Schema({
   user:{
      type:String,
   },
   message:[
      {
         sender:{
            type:String,
            enum:["User","Ai"]
         },
         content:{
            type:String,
         }
      }
   ]
},{
   timeStamps:true,
})


module.exports = mongoose.model("AiChat",aiChatSchema);