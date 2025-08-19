import React from "react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const projects = [
    {
      title: "FreshWords Extension",
      description:
        "A web extension to summarize and humanize selected text from any website. No login required, but history persists across devices via UUID.",
      video: "/videos/freshwords.mp4",
      features: [
        "Summarize and humanize any selected text on a webpage.",
        "Right-click → ‘Try with FreshWords’ via tooltip.",
        "Each request stored in recent history; users can bookmark for later.",
        "History retained across devices using UUID.",
        "No authentication required.",
        "Backend Hosted on Render."
      ],
      stack: ["MERN Stack", "Groq API", "Browser Extension APIs", "UUID"],
      github: "https://github.com/Nithin0620/FreshWords",
      link:"https://drive.google.com/drive/folders/1DkTL7FefYun3874Oj_8Lj7cUkmqHOoUD?usp=drive_link"
    },
    {
      title: "Bloggr App",
      description:
        "Full-stack blog app with CRUD, likes, comments, authentication, filters, and public profiles. Includes real-time chat and push notifications.",
      video: "/videos/bloggr.mp4",
      features: [
        "Built full-stack blog app with CRUD, likes, comments, auth, filters, and public profiles.",
        "Added real-time chat and push notifications using Socket.io.",
        "Designed REST APIs and connected MongoDB for user, post, and metadata storage.",
        "Used Zustand for global state and Tailwind CSS for adaptive, responsive UI components.",
        "Enabled dynamic post sharing and engagement features to boost interaction.",
      ],
      stack: [
        "MERN Stack",
        "Zustand",
        "JWT",
        "Cloudinary",
        "Tailwind CSS",
        "Socket.io",
      ],
      github: "https://github.com/Nithin0620/Bloggr",
      link:"https://bloggr-y7gx.onrender.com/"
    },
    {
      title: "StudyNotion Platform",
      description:
        "An EdTech platform for instructors to create/manage courses and students to purchase/access learning content.",
      video: "/videos/studynotion.mp4",
      features: [
        "Implemented secure login, course video uploads, section creation, and purchases with Razorpay.",
        "Enabled course previews, progress tracking, and category-wise browsing.",
        "Built instructor dashboards with clean UI.",
        "Used JWT for authentication and Cloudinary for video management.",
      ],
      stack: ["MERN Stack", "Razorpay", "JWT", "Cloudinary"],
      github: "https://github.com/Nithin0620/Major_project_StudyNotion",
      link:"https://study-notion-mqq9.onrender.com/"
    },
    {
      title: "Chatter App",
      description:
        "A real-time chat app with public rooms and instant messaging using Socket.io.",
      video: "/videos/chatter.mp4",
      features: [
        "Created real-time chat with Socket.io.",
        "Implemented authentication, session tracking, and chat persistence with MongoDB.",
        "Built responsive frontend with React Router.",
      ],
      stack: ["Node.js", "Express", "Socket.io", "MongoDB", "React"],
      github: "https://github.com/Nithin0620/Chat_App",
      link:"https://chatter-app-yls0.onrender.com/"
    },
    {
      title: "EduSahayak",
      description:
        "AI-powered educational app built during Code for Bharat Hackathon to provide students with personalized learning resources like chatbot help, YouTube lectures, PDF summaries, and flashcards.",
      video: "/videos/edusahayak.mp4",
      features: [
        "Developed REST APIs in Express.js for chatbot, YouTube fetch, PDF summaries, and flashcards.",
        "Used MongoDB to handle session storage, message logs, and user-specific persistence.",
        "Enabled live chatbot interactions and retrieval of learning resources.",
        "Collaborated in a team of 3 to design scalable backend architecture.",
      ],
      stack: ["Express.js", "MongoDB", "Node.js", "React", "Tailwind CSS"],
      github: "https://github.com/Nithin0620/code4bharat",
      link:"https://code4bharat.onrender.com/"
    },
  ];
  return (
    <div>
      <div className="relative w-full flex items-center justify-center  border-gradient-to-r from-transparent via-black/80 to-transparent mb-6 py-2">
        <h1 className="md:text-3xl text-xl md:font-semibold font-medium text-white relative z-10">
          Project's
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r border-gradient-to-r from-transparent via-slate-900/80 to-transparent pointer-events-none" />
      </div>
      {/* <p className="text-white">Hello world</p> */}
      <div className="space-y-12">
        {
          projects.map((project,index)=>{
            return <ProjectCard id={index} project={project}/>
          })
        }
      </div>
    </div>
  );
};

export default Projects;
