const mongoose = require("mongoose")

const visitorsSchema = new mongoose.Schema({
   iD:{
      type:Number,
      default:1
   },
   noOfVisitors:{
      type:Number
   },
   ips:[{
      type:String
   }],
   online:[{
      type:String
   }]
})


module.exports = mongoose.model("Visitors",visitorsSchema);