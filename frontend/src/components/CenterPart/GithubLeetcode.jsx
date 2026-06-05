import React from "react";
import GitHubGrid from "./GitHubGrid";
import { useGitHubStrore } from "../../store/GithubStore"; 
import { ChevronDown } from "lucide-react";
import LeetCode from "./LeetCode";
import DecryptedText from "../DecryptedText";

const GithubLeetcode = () => {
  const {
    NoofRepos,
    Followers,
    Followings,
    datesJoined,
    repos,
    Contri,
    totalConri,
  } = useGitHubStrore();

  const sortedRepos = [...repos].sort(
    (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
  );

  const showAll = false;
  const displayedRepos = showAll ? sortedRepos : sortedRepos.slice(0, 5);

  return (
    <div className="min-h-screen text-white py-6 md:px-4 px-1">
      {/* Sector Header */}
      <div className="relative w-full flex items-center justify-center mb-8">
        <h1 className="md:text-3xl m-3 text-xl md:font-semibold font-medium text-white relative z-10 cyan-glow-text cursor-default">
          <DecryptedText text="Learning's" />
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-950/20 to-transparent pointer-events-none" />
      </div>

      <div className="relative w-full mt-10 mb-3 flex items-center justify-center">
        <h1 className="text-2xl z-10 my-1 font-bold text-purple-300 purple-glow-text cursor-default">
          <DecryptedText text="GitHub Stats:" />
        </h1>
      </div>

      <div className="mb-10 premium-card p-4 rounded-3xl">
        <GitHubGrid Contri={Contri}/>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        {/* Stats Blocks */}
        <div className="flex flex-col gap-5">
          <div className="flex gap-9 justify-center md:justify-start">
            <div className="premium-card rounded-xl h-32 w-32 pt-8 shadow-md text-center bg-slate-950/20">
              <div className="text-xl text-pink-400 font-bold pink-glow-text">{NoofRepos}</div>
              <div className="text-cyan-300 text-sm mt-1">Repos</div>
            </div>
            <div className="premium-card rounded-xl h-32 w-32 pt-8 shadow-md text-center bg-slate-950/20">
              <div className="text-xl text-pink-400 font-bold pink-glow-text">{Followers}</div>
              <div className="text-cyan-300 text-sm mt-1">Followers</div>
            </div>
          </div>
          <div className="flex gap-9 justify-center md:justify-start">
            <div className="premium-card rounded-xl h-32 w-32 pt-8 shadow-md text-center bg-slate-950/20">
              <div className="text-xl text-pink-400 font-bold pink-glow-text">{Followings}</div>
              <div className="text-cyan-300 text-sm mt-1">Following</div>
            </div>
            <div className="premium-card rounded-xl h-32 w-32 pt-8 shadow-md text-center bg-slate-950/20">
              <div className="text-sm text-pink-400 font-bold leading-8 pink-glow-text">{datesJoined}</div>
              <div className="text-cyan-300 text-sm mt-1">Joined</div>
            </div>
          </div>
          <div className="w-full max-w-sm premium-card rounded-xl py-4 shadow-md text-center bg-slate-950/20 mx-auto md:mx-0">
            <div className="text-xl text-pink-400 font-bold pink-glow-text">{totalConri}</div>
            <div className="text-cyan-300 text-sm mt-1">Total Contributions</div>
          </div>
        </div>

        {/* Repos Panel */}
        <div className="premium-card rounded-2xl p-6 shadow-lg bg-slate-950/20">
          <h1 className="text-xl font-semibold mb-4 text-cyan-300 cyan-glow-text border-b border-purple-500/10 pb-2">&gt; Repositories</h1>
          <div className="space-y-3">
            {displayedRepos && displayedRepos.length > 0 ? (
              displayedRepos.map((repo) => (
                <div
                  key={repo.id || repo.name}
                  className="bg-slate-900/15 border border-purple-500/10 hover:border-cyan-300/30 transition-all duration-300 rounded-md p-3 flex justify-between items-center"
                >
                  <span className="text-sm text-gray-300 font-mono">{repo.name}</span>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-400 hover:text-cyan-200 text-sm border border-cyan-500/25 px-2.5 py-0.5 rounded hover:bg-cyan-950/20 transition-all"
                  >
                    View
                  </a>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-sm italic">No repositories found.</p>
            )}
          </div>

          {repos.length > 5 && (
            <div className="mt-4 flex justify-center">
              <button
                onClick={() => window.open("https://github.com/Nithin0620?tab=repositories", "_blank")}
                className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-all font-mono text-xs border border-cyan-500/20 px-3 py-1.5 rounded-lg hover:bg-cyan-950/10"
              >
                View More
                <ChevronDown className="transition-transform duration-300 w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="relative w-full mt-12 mb-7 flex items-center justify-center">
        <h1 className="text-2xl z-10 my-1 font-bold text-purple-300 purple-glow-text cursor-default">
          <DecryptedText text="LeetCode Stats:" />
        </h1>
      </div>
      <div className="premium-card p-4 rounded-3xl">
        <LeetCode />
      </div>
    </div>
  );
};

export default GithubLeetcode;
