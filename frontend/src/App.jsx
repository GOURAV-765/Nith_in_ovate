import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CenterPart from "./components/CenterPart";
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
    }
    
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
    }
    
    // Fetch data in background without blocking UI
    fetchDetails();
    addDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetchSubmissionDetails, addProfileVisitor, getPreviosReq, fetchDetailsforGithub, fetchGitHubRepos, fetchGridData, connectSocket, getUsersForSideBar])
  
  const [loading, setLoading] = useState(true);
  
  // Faster initial load - show content after 1.5 seconds
  // Users see dummy data immediately and real data updates when available

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      // console.log("++++++++++++++++++++++++++++++", process.env.REACT_APP_BASE_URL);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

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
