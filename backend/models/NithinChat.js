const mongoose = require("mongoose");

const nithinChatSchema = new mongoose.Schema({
   visitorId: {
      type: String,
      required: true,
   },
   visitorEmail: {
      type: String,
   },
   visitorName: {
      type: String,
   },
   messages: [
      {
         sender: {
            type: String,
            enum: ["Visitor", "Nithin"],
            required: true,
         },
         content: {
            type: String,
            required: true,
         },
         timestamp: {
            type: Date,
            default: Date.now,
         },
      },
   ],
}, {
   timestamps: true,
});

module.exports = mongoose.model("NithinChat", nithinChatSchema);
