import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CenterPart from "./components/CenterPart";
import Squares from "./ReactBits/Squares";
import SplashCursor from "./ReactBits/SplashCursor";
import ClickSpark from "./ReactBits/ClickSpark";
import { useGitHubStrore } from "./store/GithubStore";
import { useBackendStore } from "./store/Backend";
import { useLeetcodeStore } from "./store/LeetcodeStore";
import { useChatStore } from "./store/ChatStore";
// import ProgressBar from "./components/ProgressBar"

const App = () => {
  const { fetchSubmissionDetails } = useLeetcodeStore();
  const { addProfileVisitor, getPreviosReq } = useBackendStore();
  const { fetchDetailsforGithub, fetchGitHubRepos, fetchGridData } = useGitHubStrore();
  const { connectSocket, getUsersForSideBar } = useChatStore();
  const fetchDetails = async () => {
    await fetchDetailsforGithub();
    await fetchGitHubRepos();
    await fetchGridData();
    await fetchSubmissionDetails();
  }
  const addDetails = async () => {
    await addProfileVisitor();
    await getPreviosReq();
    await getUsersForSideBar();
    await connectSocket();
  }
  useEffect(() => {
    fetchDetails();
    addDetails();
  }, [])
  const [loading, setLoading] = useState(true);
  setTimeout(() => {
    setLoading(false);
  }, 5000);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-black">
        <svg
          viewBox="0 0 600 150"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[500px] h-[150px]"
        >
          <text
            x="50"
            y="100"
            fontSize="100"
            fontFamily="'Great Vibes', cursive"
            fill="none"
            stroke="white"
            strokeWidth="2"
            className="animate-handwriting"
          >
            KS  Nithin
          </text>
        </svg>
      </div>
    );
  }
  return (
    <div className="min-h-screen overflow-x-hidden page-fade transition-all duration-500s ease-in-out flex justify-center bg-black relative">
      {/* Animated glowing background circle */}
      <div class="glow-container">
        <span class="glow orb-1"></span>
        <span class="glow orb-2"></span>
        <span class="glow orb-3"></span>
        <span class="glow orb-4"></span>
      </div>


      <ClickSpark
        sparkColor="#f2d2fc"
        sparkSize={20}
        sparkRadius={60}
        sparkCount={8}
        duration={500}
        extraScale={1.5}
        easing="ease-in-out"
      >
        {/* <SplashCursor/>

        <Squares
          speed={0.65}
          squareSize={40}
          direction="diagonal"
          borderColor="#91e4ff"
          hoverFillColor="#222"
        /> */}

        <div className="overflow-x-hidden">
          {/* <ProgressBar/> */}

          <Navbar />

          <div className="overflow-y-scroll overflow-x-hidden w-full h-full scroll-content">
            <CenterPart />
          </div>

          <Footer />
        </div>
      </ClickSpark>
    </div>
  );
};

export default App;
