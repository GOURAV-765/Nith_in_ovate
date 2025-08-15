const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
   sender:{
      type:String,
      required:true,
   },
   receiver:{
      type:String,
      required:true,
   },
   SenderEmail:{
      type:String,
   },
   receiverEmail:{
      type:String,
   },
   message:{
      type:String,
   },
   seen:{
      type:Boolean
   }
},{
   timestamps:true,
})

module.exports = mongoose.model("Message",messageSchema);