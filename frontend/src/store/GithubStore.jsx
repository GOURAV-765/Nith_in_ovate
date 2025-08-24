import {create} from "zustand"
import axios from "axios"

export const useGitHubStrore  = create((set,get)=>({

   NoofRepos : 0,
   Followers:0,
   Followings:0,
   datesJoined:"",
   repos:[],
   Contri:[],
   totalConri:0,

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
         // console.log("Error in fetching github details.");
      }
   },
   fetchGitHubRepos : async()=>{
      try{
         const response = await axios.get("https://api.github.com/users/Nithin0620/repos");
         set({repos: response.data});
      }
      catch(e){
         // console.log("Error in fetching github Repos.");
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
         // console.error("Error fetching GitHub data:", e.response?.data || e.message);
      }
   }
})) 
