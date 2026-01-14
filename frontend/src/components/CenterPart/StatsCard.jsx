import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const StatsCard = ({ username, rank, totalSubmissionNum }) => {
  const all = totalSubmissionNum.find((d) => d.difficulty === "All");
  const easy = totalSubmissionNum.find((d) => d.difficulty === "Easy");
  const medium = totalSubmissionNum.find((d) => d.difficulty === "Medium");
  const hard = totalSubmissionNum.find((d) => d.difficulty === "Hard");

  const totalSolved = all.count || 10;
  const totalProblems = easy.count + medium.count + hard.count;

  return (
    <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl -translate-x-8 md:translate-x-0 shadow-md p-5 w-[320px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-purple-600">{username}</h1>
        <span className="text-sm font-bold text-purple-500">#{rank}</span>
      </div>

      {/* Circular Progress */}
      <div className="flex justify-center items-center mb-4">
        <div className="w-24 h-24">
          <CircularProgressbar
            value={totalSolved}
            maxValue={3656}
            text={`${totalSolved}`}
            styles={buildStyles({
              textColor: "#6B21A8",
              pathColor: "#D946EF",
              trailColor: "#E9D5FF",
            })}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="space-y-3">
        <div className="flex justify-between items-center text-sm">
          <span className="text-green-500 font-medium">Easy</span>
          <div className="flex-1 mx-2 h-[3px] bg-gray-300">
            <div
              className="h-[3px] bg-green-400"
              style={{
                width: `${(easy.count / 890) * 100}%`, // replace with real total easy
              }}
            />
          </div>
          <span className="text-purple-600">
            {easy.count} / 890
          </span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-purple-500 font-medium">Medium</span>
          <div className="flex-1 mx-2 h-[3px] bg-gray-300">
            <div
              className="h-[3px] bg-purple-400"
              style={{
                width: `${(medium.count / 1904) * 100}%`, // replace with real total medium
              }}
            />
          </div>
          <span className="text-purple-600">
            {medium.count} / 1904
          </span>
        </div>

        <div className="flex justify-between items-center text-sm">
          <span className="text-pink-500 font-medium">Hard</span>
          <div className="flex-1 mx-2 h-[3px] bg-gray-300">
            <div
              className="h-[3px] bg-pink-400"
              style={{
                width: `${(hard.count / 862) * 100}%`, // replace with real total hard
              }}
            />
          </div>
          <span className="text-purple-600">
            {hard.count} / 862
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
