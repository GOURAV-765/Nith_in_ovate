import React,{useRef,useEffect} from "react";
import "./GitHubGrid.css";

const GitHubGrid = ({ Contri }) => {
  const shades = [
    "#161b22",
    "#0e4429",
    "#006d32", 
    "#26a641",
    "#39d353"  
  ];
 const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollLeft = containerRef.current.scrollWidth;
    }
  }, [Contri]);

  const formateDate = (data)=>{
    const isoDate =new Date(data);
    const date = new Date(isoDate);

    const options = { day: "numeric", month: "long", year: "numeric" };
    const formattedDate = date.toLocaleDateString("en-US", options);
    return formattedDate;
  }

  const getColor = (count ) => {
    if (count === 0) return shades[0];
    if (count < 3) return shades[1];
    if (count < 6) return shades[2];
    if (count < 10) return shades[3];
    return shades[4];
  };

  return (
    <div ref={containerRef} className="github-grid-container flex space-x-1 py-2 rounded-md overflow-y-hidden min-h-full overflow-x-auto">
      {Contri.map((week, i) => (
        <div key={i} className="flex relative flex-col  space-y-1">
          {week.contributionDays.map((day, j) => (
            <div
              key={j}
              // title={`${day.date}: ${day.contributionCount} contributions`}
              className="tooltip w-3 h-3 rounded-sm"
              style={{ backgroundColor: getColor(day.contributionCount) }}
            >

            <span className="tooltiptext absolute z-50 text-xs">{day.contributionCount} contribution on {formateDate(day.date)}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default GitHubGrid;
