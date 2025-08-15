const { timeStamp } = require("console")
const mongoose = require("mongoose")

const aiChatSchema = new mongoose.SchemaType({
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
   timeStamp:true,
})


module.exports = mongoose.model("AiChat",aiChatSchema);