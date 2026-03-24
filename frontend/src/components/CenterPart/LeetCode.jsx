import React from "react";
import { useLeetcodeStore } from "../../store/LeetcodeStore";
import StatsCard from "./StatsCard"
// helper to format timestamp into dd.mm.yy
const formatDate = (timestamp) => {
  const d = new Date(Number(timestamp) * 1000);
  const day = d.getDate();
  const month = d.getMonth() + 1;
  const year = d.getFullYear().toString().slice(-2);
  return `${day}.${month}.${year}`;
};

// colors for submission status
const statusColors = {
  Accepted: "bg-green-500 text-white",
  "Runtime Error": "bg-red-500 text-white",
  "Time Limit Exceeded": "bg-orange-500 text-white",
  "Wrong Answer": "bg-pink-500 text-white",
};

const LeetCode = () => {
   const { recentSubmission, leetcodeCalender,ranking,submissions } = useLeetcodeStore();

   const recent5 = recentSubmission.slice(0, 5);

   // calendar data
   // console.log("recentSubmission",recentSubmission);
   // console.log("submissions",submissions);
   const calData = JSON.parse(leetcodeCalender || "{}");

   // sort timestamps ascending
   const entries = Object.entries(calData).sort(
      ([a], [b]) => Number(a) - Number(b)
   );

   // group into weeks (7 days per col)
   const weeks = [];
   let currentWeek = [];

   entries.forEach(([ts, count]) => {
      const date = new Date(Number(ts) * 1000);
      const day = date.getDay(); // 0 = Sunday
      currentWeek.push({ ts, count });

      if (day === 6) {
         // Saturday -> end of week
         weeks.push(currentWeek);
         currentWeek = [];
      }
   });
   if (currentWeek.length > 0) weeks.push(currentWeek);

   return (
      <div className="p-4 flex flex-col md:flex-row gap-10 justify-evenly text-white">
         
         <StatsCard username="Nithin0620" rank={ranking} totalSubmissionNum={submissions}/>
         <div className="flex flex-col gap-6 items-center">
            <h2 className="text-xl font-semibold mb-3 text-purple-400">
         Recent Activities
         </h2>
         <div className="space-y-2 ">
         {recent5.map((sub, idx) => (
            <div key={idx} className="flex items-center gap-4">
               <span className="w-20 text-sm">{formatDate(sub.timestamp)}</span>
               <span
               className={`px-2 py-1 rounded text-xs font-semibold ${
                  statusColors[sub.statusDisplay] || "bg-gray-500"
               }`}
               >
               {sub.statusDisplay === "Accepted"
                  ? "AC"
                  : sub.statusDisplay === "Runtime Error"
                  ? "RE"
                  : sub.statusDisplay === "Time Limit Exceeded"
                  ? "TLE"
                  : "WA"}
               </span>
               <span className="text-blue-400 font-semibold w-12 text-sm">
               {sub.lang.toUpperCase()}
               </span>
               <span className="text-purple-400">{sub.title}</span>
            </div>
         ))}
         
         </div>
         <div className="flex flex-col  gap-6 scale-[0.80]">
            <div className="flex gap-5">
               <div className="flex  gap-3">
               <span
               className={`px-2 py-1 rounded text-xs font-semibold ${
                  statusColors["Accepted"] || "bg-gray-500"
               }`}
               >
               AC
                  
               </span>
               <p>- Accepted</p>
            </div>
            <div className="flex  gap-3">
               <span
               className={`px-2 py-1 rounded text-xs font-semibold ${
                  statusColors["Time Limit Exceeded"] || "bg-gray-500"
               }`}
               >
               TLE
                  
               </span>
               <p>- Time Limit Exceeded</p>
            </div>
            </div>
            <div className="flex gap-5">
               <div className="flex  gap-3">
               <span
               className={`px-2 py-1 rounded text-xs font-semibold ${
                  statusColors["Runtime Error"] || "bg-gray-500"
               }`}
               >
               RE
                  
               </span>
               <p>- Runtime Error</p>
            </div>
            <div className="flex  gap-3">
               <span
               className={`px-2 py-1 rounded text-xs font-semibold ${
                  statusColors["Wrong Answer"] || "bg-gray-500"
               }`}
               >
               WA
                  
               </span>
               <p>- Wrong Answer</p>
            </div>
            </div>
         </div>
         </div>

         {/* Calendar */}
         {/* <h2 className="text-xl font-semibold mt-8 text-purple-400">
         Calendar
         </h2>
         <CalenderLeetcode calData={leetcodeCalender}/> */}

      </div>
   );
};

export default LeetCode;
