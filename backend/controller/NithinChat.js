const NithinChat = require("../models/NithinChat");
const nodemailer = require("nodemailer");
const { io, getReceiverSocketId } = require("../config/Socketio");

const NITHIN_ID = "2663e4d5-596f-444f-a864-08f47993b7b5";

// Email transporter
const transporter = nodemailer.createTransport({
   service: "gmail",
   auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
   },
});

exports.sendMessageToNithin = async (req, res) => {
   try {
      const { visitorId, visitorEmail, visitorName, message } = req.body;

      if (!visitorId || !message) {
         return res.status(400).json({
            success: false,
            message: "Visitor ID and message are required",
         });
      }

      let chat = await NithinChat.findOne({ visitorId });

      if (!chat) {
         chat = new NithinChat({
            visitorId,
            visitorEmail,
            visitorName,
            messages: [],
         });
      }

      chat.messages.push({
         sender: "Visitor",
         content: message,
         timestamp: new Date(),
      });

      await chat.save();

      // Emit realtime update to Nithin
      const nithinSocketId = getReceiverSocketId(NITHIN_ID);
      if (nithinSocketId) {
         io.to(nithinSocketId).emit("nithinChatMessage", {
            visitorId,
            message: {
               sender: "Visitor",
               content: message,
               timestamp: new Date(),
            },
         });
      }

      // Send email notification to Nithin
      try {
         await transporter.sendMail({
            from: "nithin30302@gmail.com",
            to: "nithin30302@gmail.com",
            subject: `New message from ${visitorId} - Nith in Ovate`,
            html: `
               <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                  <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 8px; color: white;">
                     <h2 style="margin: 0; font-size: 24px;">📧 New Message Received</h2>
                  </div>
                  <div style="padding: 20px; background: #f9f9f9; border: 1px solid #eee; border-radius: 8px; margin-top: 10px;">
                     <p><strong>Visitor ID:</strong> ${visitorId}</p>
                     <hr style="border: none; border-top: 1px solid #ddd; margin: 15px 0;">
                     <p><strong>Message:</strong></p>
                     <p style="background: white; padding: 15px; border-left: 4px solid #667eea; border-radius: 4px;">${message}</p>
                     <p style="margin-top: 20px; color: #666; font-size: 14px;">
                        <a href="${process.env.NODE_ENV === 'production' ? 'https://nith-in-ovate.onrender.com' : 'http://localhost:3000'}" style="color: #667eea; text-decoration: none; font-weight: bold;">
                           👉 Click here to reply to this visitor
                        </a>
                     </p>
                  </div>
               </div>
            `,
         });
      } catch (emailError) {
         console.log("Email notification failed (non-critical):", emailError.message);
         // Don't fail the request if email fails
      }

      return res.status(200).json({
         success: true,
         message: "Message sent to Nithin successfully",
         data: chat,
      });
   } catch (error) {
      console.log("Error sending message to Nithin:", error);
      return res.status(500).json({
         success: false,
         message: "Error sending message to Nithin",
      });
   }
};

exports.getNithinChatHistory = async (req, res) => {
   try {
      const { visitorId } = req.params;

      if (!visitorId) {
         return res.status(400).json({
            success: false,
            message: "Visitor ID is required",
         });
      }

      const chat = await NithinChat.findOne({ visitorId });

      if (!chat) {
         return res.status(200).json({
            success: true,
            message: "No chat history found",
            data: { messages: [] },
         });
      }

      return res.status(200).json({
         success: true,
         message: "Chat history fetched successfully",
         data: chat,
      });
   } catch (error) {
      console.log("Error fetching chat history:", error);
      return res.status(500).json({
         success: false,
         message: "Error fetching chat history",
      });
   }
};

exports.replyToVisitor = async (req, res) => {
   try {
      const { visitorId, message } = req.body;

      if (!visitorId || !message) {
         return res.status(400).json({
            success: false,
            message: "Visitor ID and message are required",
         });
      }

      const chat = await NithinChat.findOne({ visitorId });

      if (!chat) {
         return res.status(404).json({
            success: false,
            message: "Chat not found",
         });
      }

      chat.messages.push({
         sender: "Nithin",
         content: message,
         timestamp: new Date(),
      });

      await chat.save();

      // Emit realtime update to Visitor
      const visitorSocketId = getReceiverSocketId(visitorId);
      if (visitorSocketId) {
         io.to(visitorSocketId).emit("nithinChatMessage", {
            visitorId,
            message: {
               sender: "Nithin",
               content: message,
               timestamp: new Date(),
            },
         });
      }

      return res.status(200).json({
         success: true,
         message: "Reply sent successfully",
         data: chat,
      });
   } catch (error) {
      console.log("Error replying to visitor:", error);
      return res.status(500).json({
         success: false,
         message: "Error replying to visitor",
      });
   }
};

exports.getAllChats = async (req, res) => {
   try {
      const chats = await NithinChat.find().sort({ updatedAt: -1 });

      return res.status(200).json({
         success: true,
         message: "All chats fetched successfully",
         data: chats,
      });
   } catch (error) {
      console.log("Error fetching all chats:", error);
      return res.status(500).json({
         success: false,
         message: "Error fetching all chats",
      });
   }
};
