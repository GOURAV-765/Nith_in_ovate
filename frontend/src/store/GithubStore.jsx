import {create} from "zustand"
import axios from "axios"

// const BASE_URL = process.env.NODE_ENV === 'development'
   // ? "http://localhost:4000/api"
   // :"https://nith-in-ovate.onrender.com/api";

// Dummy data for faster initial load
const DUMMY_GITHUB_DATA = {
   NoofRepos: 45,
   Followers: 7,
   Followings: 4,
   datesJoined: "august 3, 2024",
   repos: [
      
      { id: 1, name: "Nith_in_ovate", description: "Innovative portfolio project", url: "https://github.com/Nithin0620/Nith_in_ovate", stars: 12, language: "JavaScript" },
      { id: 2, name: "AI-Chat-Bot", description: "AI powered chat application", url: "https://github.com/Nithin0620/AI-Chat-Bot", stars: 8, language: "Python" },
      { id: 3, name: "React-Components", description: "Reusable React components library", url: "https://github.com/Nithin0620/React-Components", stars: 15, language: "JavaScript" },
   ],
   Contri: [],
   totalConri: 1250,
}

export const useGitHubStrore  = create((set,get)=>({

   NoofRepos : DUMMY_GITHUB_DATA.NoofRepos,
   Followers: DUMMY_GITHUB_DATA.Followers,
   Followings: DUMMY_GITHUB_DATA.Followings,
   datesJoined: DUMMY_GITHUB_DATA.datesJoined,
   repos: DUMMY_GITHUB_DATA.repos,
   Contri: DUMMY_GITHUB_DATA.Contri,
   totalConri: DUMMY_GITHUB_DATA.totalConri,

   fetchDetailsforGithub: async()=>{
      try{
         const response = await axios.get("https://api.github.com/users/Nithin0620");
         const isoDate = response.data.created_at;
         const date = new Date(isoDate);

         const options = { day: "numeric", month: "long", year: "numeric" };
         const formattedDate = date.toLocaleDateString("en-US", options);
         set({
            NoofRepos: response.data.public_repos,
            Followers: response.data.followers,
            Followings: response.data.following,
            datesJoined: formattedDate
         });
      }
      catch(e){
         console.log("Using dummy GitHub details - API error");
      }
   },
   fetchGitHubRepos : async()=>{
      try{
         const response = await axios.get("https://api.github.com/users/Nithin0620/repos");
         set({repos: response.data});
      }
      catch(e){
         console.log("Using dummy GitHub repos - API error");
      }
   },
   fetchGridData : async () => {
      try {
         const response = await axios.post(
            "https://api.github.com/graphql",
            {
            query: `
               query {
                  user(login: "Nithin0620") {
                  contributionsCollection {
                     contributionCalendar {
                        totalContributions
                        weeks {
                        contributionDays {
                           date
                           contributionCount
                           color
                        }
                        }
                     }
                  }
                  }
               }
            `,
            },
            {
            headers: {
               "Authorization": `Bearer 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`, 
               "Content-Type": "application/json",
            },
            }
         );
         set({
            totalConri: response.data.data.user.contributionsCollection.contributionCalendar.totalContributions,
            Contri: response.data.data.user.contributionsCollection.contributionCalendar.weeks
         });
      } 
      catch (e) {
         console.log("Using dummy GitHub grid - API error");
      }
   }
})) 
