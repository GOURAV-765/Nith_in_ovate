import React from "react";
import GitHubGrid from "./GitHubGrid";
import { useGitHubStrore } from "../../store/GithubStore"; 
import { ChevronDown } from "lucide-react";
import LeetCode from "./LeetCode";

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

  // showAll state is commented out as the button now redirects to GitHub instead
  // const [showAll, setShowAll] = useState(false);
  const showAll = false;

  const displayedRepos = showAll ? sortedRepos : sortedRepos.slice(0, 5);

  return (
    <div className=" min-h-screen text-white py-6 md:px-4 px-1">
      <div className="relative w-full flex items-center justify-center mb-8">
        <h1 className="md:text-3xl m-3 text-xl md:font-semibold font-medium text-white relative z-10">
          Learning&apos;s
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-900/80 to-transparent pointer-events-none" />
      </div>

      <div className="relative w-full mt-10 mb-3 flex items-center justify-center">
        <h1 className="text-2xl z-10 my-1 font-bold ">
          GitHub Stats:
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-900/80 to-transparent pointer-events-none" />
      </div>

      <div className="mb-10">
        <GitHubGrid  Contri={Contri}/>
      </div>

      <div className="bg-black/40 md:mx-14 mr-2  grid md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-5">
         <div className="flex gap-9">
           <div className="bg-black/70 border border-white border-opacity-50 rounded-xl h-32 w-32 pt-8 shadow-md text-center">
              <div className="text-xl text-purple-400/90 font-bold">{NoofRepos}</div>
              <div className="text-cyan-300 text-xl">Repos</div>
            </div>
            <div className="bg-black/70 border border-white border-opacity-50 rounded-xl  h-32 w-32 pt-8 shadow-md text-center">
              <div className="text-xl text-purple-400/90 font-bold">{Followers}</div>
              <div className="text-cyan-300 text-xl">Followers</div>
            </div>
         </div>
          <div className="flex gap-9 ">
            <div className="bg-black/70 border border-white border-opacity-50 rounded-xl  h-32 w-32 pt-8 shadow-md text-center">
            <div className="text-xl text-purple-400/90 font-bold">{Followings}</div>
            <div className="text-cyan-300 text-xl">Following</div>
          </div>
          <div className="bg-black/70 border border-white border-opacity-50 rounded-xl  h-32 w-32 pt-8 shadow-md text-center">
            <div className="text-base text-purple-400/90 font-semibold">{datesJoined}</div>
            <div className="text-cyan-300 text-xl">Joined</div>
          </div>
          </div>
          <div className="w-72 bg-black/70 border border-white rounded-xl border-opacity-50rounded-xl py-4 shadow-md text-center">
            <div className="text-xl text-purple-400/90 font-bold">{totalConri}</div>
            <div className="text-cyan-300 text-xl">Total Contributions</div>
          </div>
        </div>

        <div className="bg-black/70 border border-white border-opacity-50 rounded-2xl p-6 shadow-lg">
          <h1 className="text-xl font-semibold mb-4">Repositories</h1>
          <div className="space-y-3">
            {displayedRepos && displayedRepos.length > 0 ? (
              displayedRepos.map((repo) => (
                <div
                  key={repo.id || repo.name}
                  className="bg-slate-900/70 hover:bg-gray-900 transition rounded-md p-3 flex justify-between items-center"
                >
                  <span className="text-sm">{repo.name}</span>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400 hover:underline text-sm"
                  >
                    View
                  </a>
                </div>
              ))
            ) : (
              <p className="text-gray-400">No repositories found.</p>
            )}
          </div>

          {repos.length > 5 && (
            <div className="mt-4 flex justify-center">
              <button
                // onClick={() => setShowAll(!showAll)}
                onClick={()=>window.open("https://github.com/Nithin0620?tab=repositories", "_blank")}
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition"
              >
                View More
                <ChevronDown
                  className={`transition-transform duration-300`}
                />
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="relative w-full mt-10 mb-7 flex items-center justify-center">
        <h1 className="text-2xl z-10 my-1 font-bold ">
          LeetCode Stats:
        </h1>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-900/80 to-transparent pointer-events-none" />
      </div>
      <LeetCode/>
    </div>
  );
};

export default GithubLeetcode;
