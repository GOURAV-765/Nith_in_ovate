const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
// const path = require("path");

const { dbConnect } = require("./config/database.js");
const { app, server } = require("./config/Socketio.js");

const AichatRoutes = require("./routes/AichatRoutes.js")
const MessageRouter = require("./routes/MessageRouter.js")
const VisitorRoutes = require("./routes/VisitorRoutes.js")
const leetcodeRoutes = require('./routes/LeetcodeRoute.js');
const NithinChatRoutes = require("./routes/NithinChatRoutes.js");
const ContactRoutes = require("./routes/ContactRoutes.js");
const path = require("path")

require("dotenv").config();

const PORT = process.env.PORT;
// const __dirname = path.resolve();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.NODE_ENV === 'production' 
      ? "https://nithin-5pwd.onrender.com"
      : "http://localhost:3000",
    credentials: true,
  })
);


// app.use(express.static(path.join(__dirname, '../frontend/build')));

app.use('/api', leetcodeRoutes);
app.use("/api/ai",AichatRoutes)
app.use("/api/message",MessageRouter)
app.use("/api/visitor",VisitorRoutes)
app.use("/api/nithin-chat", NithinChatRoutes);
app.use("/api/contact", ContactRoutes);


// app.use(express.static(path.join(__dirname, '../frontend/dist')));

// app.get('*', (req, res) => {
//   res.sendFile(path.join(__dirname, "../frontend" , "dist" , "index.html"));
// });


server.listen(PORT, () => {
  console.log(`[Server] 🚀 Server running on PORT: ${PORT}`);
  console.log(`[Server] 🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  dbConnect();
});

app.get("/" , (req,res)=>{
  res.send(`<h1> This is homepage, response from server hance the server is up and running <h1/>`)
})

app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend", "build", "index.html"));
});