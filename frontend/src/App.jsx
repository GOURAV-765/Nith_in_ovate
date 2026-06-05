import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CenterPart from "./components/CenterPart";
import ClickSpark from "./ReactBits/ClickSpark";
import SpaceParticles from "./components/SpaceParticles";
import { useGitHubStrore } from "./store/GithubStore";
import { useBackendStore } from "./store/Backend";
import { useLeetcodeStore } from "./store/LeetcodeStore";
import { useChatStore } from "./store/ChatStore";

const App = () => {
  const { fetchSubmissionDetails } = useLeetcodeStore();
  const { addProfileVisitor, getPreviosReq } = useBackendStore();
  const { fetchDetailsforGithub, fetchGitHubRepos, fetchGridData } = useGitHubStrore();
  const { connectSocket, getUsersForSideBar } = useChatStore();
  const [loading, setLoading] = useState(true);
  const [warping, setWarping] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [mouseActive, setMouseActive] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        await Promise.all([
          fetchDetailsforGithub(),
          fetchGitHubRepos(),
          fetchGridData(),
          fetchSubmissionDetails()
        ]);
      } catch (e) {
        console.log("Error fetching details, using dummy data");
      }
    };
    
    const addDetails = async () => {
      try {
        await Promise.all([
          addProfileVisitor(),
          getPreviosReq(),
          getUsersForSideBar(),
          connectSocket()
        ]);
      } catch (e) {
        console.log("Error adding details, using dummy data");
      }
    };
    
    fetchDetails();
    addDetails();
  }, [fetchSubmissionDetails, addProfileVisitor, getPreviosReq, fetchDetailsforGithub, fetchGitHubRepos, fetchGridData, connectSocket, getUsersForSideBar]);

  // Loader timer - 3.0s load duration
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Listen to warp speed event triggers to blur/scale elements
  useEffect(() => {
    const handleWarpStart = () => setWarping(true);
    const handleWarpEnd = () => setWarping(false);

    window.addEventListener("warp-start", handleWarpStart);
    window.addEventListener("warp-end", handleWarpEnd);

    return () => {
      window.removeEventListener("warp-start", handleWarpStart);
      window.removeEventListener("warp-end", handleWarpEnd);
    };
  }, []);

  // Track mouse position for the spotlight glow overlay
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setMouseActive(true);
    };
    const handleMouseLeave = () => {
      setMouseActive(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#03010b] select-none relative overflow-hidden">
        {/* Particle Space Background behind signature */}
        <SpaceParticles />

        {/* Glow ambient backdrops */}
        <div className="absolute w-96 h-96 rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
        <div className="absolute w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none translate-x-32 translate-y-32" />

        {/* Drawing Handwriting Signature SVG */}
        <div className="z-10 flex flex-col items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-[90vw] max-w-[500px] h-[150px] filter drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]"
          >
            <defs>
              <linearGradient id="sigGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#a78bfa" />
                <stop offset="100%" stopColor="#f472b6" />
              </linearGradient>
            </defs>
            <text
              x="50"
              y="100"
              fontSize="90"
              fontFamily="'Great Vibes', cursive"
              fill="none"
              stroke="url(#sigGradient)"
              strokeWidth="2.5"
              className="animate-handwriting"
            >
              KS Nithin
            </text>
          </svg>
          <span className="text-[9px] font-mono tracking-[0.4em] text-purple-400 uppercase font-bold pl-[0.4em] mt-4 animate-pulse">
            LOADING COGNITIVE INTERFACE
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden page-fade transition-all duration-500s ease-in-out flex justify-center bg-[#03010b] relative">
      
      {/* Interactive dynamic particles constellation and background planets */}
      <SpaceParticles />

      {/* Mouse Follow Spotlight Glow Overlay (illuminates frontend cards from front) */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500"
        style={{
          opacity: mouseActive && !warping ? 1 : 0,
          background: `radial-gradient(400px at ${mousePos.x}px ${mousePos.y}px, rgba(34, 211, 238, 0.08) 0%, rgba(167, 139, 250, 0.03) 50%, transparent 100%)`
        }}
      />

      <ClickSpark
        sparkColor="#22d3ee"
        sparkSize={20}
        sparkRadius={60}
        sparkCount={8}
        duration={500}
        extraScale={1.5}
        easing="ease-in-out"
      >
        <div className="overflow-x-hidden w-full relative z-10">
          <Navbar />

          {/* Warp drive transition blur container */}
          <div className={warping ? "warp-container-active" : "warp-container-normal"}>
            <div className="overflow-y-scroll overflow-x-hidden w-full h-full scroll-content">
              <CenterPart />
            </div>

            <Footer />
          </div>
        </div>
      </ClickSpark>
    </div>
  );
};

export default App;
