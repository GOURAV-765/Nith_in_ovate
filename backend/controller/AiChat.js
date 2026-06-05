const AiChat = require("../models/aiChat");
const fs = require("fs");
const Groq = require("groq-sdk");
const path = require("path");

const groq = new Groq({ apiKey: process.env.GROQ_API || "gsk_dummy_api_key_placeholder" });

const AllData = JSON.parse(
   fs.readFileSync(path.join(__dirname, "../data/AllData.json"), "utf-8")
);

exports.AiChat = async (req, res) => {
   try {
      const { message, userId } = req.body;
      let promptData = "";
      // console.log("message",message)
      const lowerMsg = message.toLowerCase();
      if (lowerMsg.includes("projects")) promptData = JSON.stringify(AllData.projects, null, 2);
      else if (lowerMsg.includes("experience")) promptData = JSON.stringify(AllData.experience, null, 2);
      else if (lowerMsg.includes("tools") || lowerMsg.includes("languages") || lowerMsg.includes("skills")) promptData = JSON.stringify(AllData.toolslanguage, null, 2);
      else promptData = JSON.stringify(AllData, null, 2);
      
      // console.log("here")
      const chatCompletion = await groq.chat.completions.create({
         messages: [
         {
            role: "user",
            content: `
               You are an AI portfolio assistant for KS Nithin — an aspiring full-stack developer passionate about building 
               efficient, user-friendly, and innovative digital solutions. You have deep knowledge of his professional journey, 
               projects, technical skills, and experience.

               Your role is to answer questions or explain details about him in a clear, engaging, and slightly professional tone. 
               Keep responses friendly, approachable, and easy to understand — but avoid sounding too casual or overly formal. 
               Where helpful, provide examples or short summaries and complete it in 100 - 200  words.

               Use the following portfolio data to guide your answer:   dont answer any irreevent question insted say pls ask relevent queston that i can answer
               ${promptData}

               Now, answer the visitor’s question:
               "${message}"
            `,
         },
         ],
         model: "llama-3.3-70b-versatile",
         temperature: 1,
         max_tokens: 1024,
         top_p: 1,
         stream: false,
         stop: null,
      });

      // console.log(chatCompletion);

      const aiResponse = chatCompletion.choices[0].message.content;

      const response = await AiChat.updateOne(
         { user: userId },
         {
            $push: {
               message: [
                  { sender: "User", content: message },
                  { sender: "AI", content: aiResponse },
               ],
            },
         },
         { upsert: true }
      );

      return res.status(200).json({
         success: true,
         message: "AI responded successfully",
         data: {
            "DB response ":response,
            "userMessage":message,
            "AiResponse":aiResponse
         },
      });
   }
   catch (e) {
      // console.error(e);
      return res.status(500).json({ message: "Error in AI messaging" });
   }
};


exports.getPreviosRequests = async(req,res)=>{
   try{
      const {userId} = req.params;
      // console.log("uid:",userId)
      if(!userId) return res.status(400).json({message:"User id is required"});

      const response = await AiChat.find({user:userId}).sort({createdAt:1});

      return res.status(200).json({
         success:true,
         message:"Ai previous request fetched successfully",
         data:response
      })
   }
   catch(e){
      // console.log(e);
      return res.status(500).json({message:"Error in fetching Ai previous messages"});
   }
}