const mongoose = require("mongoose")

const visitorsSchema = new mongoose.Schema({
   iD:{
      type:String,
      default:1
   },
   noOfVisitors:{
      type:Number,
      default:0
   },
   ips:[{
      type:String
   }],
   online:[{
      type:String
   }]
})


module.exports = mongoose.model("Visitors",visitorsSchema);