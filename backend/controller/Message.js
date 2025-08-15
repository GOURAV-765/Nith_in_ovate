const Message = require("../models/Message")
const {getReceiverSocketId , io} = require("../config/Socketio")

exports.sendMessage = async(req,res)=>{
   try{
      const {senderId,receiverId,senderEmail,receiverEmail,message} = req.body;

      if(!senderId || !receiverId) return res.status(400).json({message:"SenderId or receiverId is not available"});

      const response = await Message.create({
         sender:senderId,
         receiver:receiverId,
         senderEmail : senderEmail?.trim(),
         receiverEmail:receiverEmail?.trim(),
         message:message?.trim(),
         seen:false,
      })

      const receiverSocketId = getReceiverSocketId(receiverId);
      console.log("receiver socket id" ,receiverSocketId)
      if(receiverSocketId) io.to(receiverSocketId).emit("newMessage",response);

      return res.status(200).json({
         success:true,
         message:"Message sent Successfully",
         data:response,
      })
   }
   catch(e){
      console.log(e);
      return res.status(500).json({message:"Error occured in sending Message"});
   }
}


exports.getMessages = async(req,res)=>{
   try{
      const {senderId,receiverId} = req.body;

      if(!senderId || !receiverId) return res.status(400).json({message:"SenderId or receiverId is not available"});


      const response = await Message.find({
         $or:[
            { sender: senderId, receiver: receiverId },
            { sender: receiverId, receiver: senderId }
         ]
      }).sort({ createdAt: 1 });;

      if(!response) return res.status(400).json({message:"Error in fetching past Messages"});

      return res.status(200).json({
         success:true,
         message:"Past Messages fetched successfully",
         data:response
      })
   }
   catch(e){
      return res.status(500).json({message:"Error occured in Fetching past Messages"});
   }
}