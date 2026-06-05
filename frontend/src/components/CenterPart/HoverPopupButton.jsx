const HoverPopupButton = ({ link, img, label, icon: Icon }) => {
  return (
    <div className="relative flex items-center justify-center group">
      {/* Main button */}
      <div
        className="p-3 py-8 rounded-full text-white shadow-md transition-all duration-300
                   group-hover:-translate-y-7 group-hover:text-cyan-300 group-hover:rotate-12 cursor-pointer filter group-hover:drop-shadow-[0_0_8px_#22d3ee]"
        onClick={() => window.open(link, "_blank")}
      >
        <Icon size={32} />
      </div>

      <div
        className="absolute -top-36 -z-10 group-hover:z-10 rounded-t-[2.2rem] rounded-br-[2.2rem] translate-x-5 left-1/2 transform 
                   bg-slate-950/90 text-white w-80 h-44 flex items-center justify-center
                   shadow-[0_0_20px_rgba(34,211,238,0.25)] text-sm cursor-pointer opacity-0 group-hover:opacity-100 border border-cyan-400/30
                   transition-all duration-500 group-hover:-translate-y-6"
        onClick={() => window.open(link, "_blank")}
      >
        <img src={img} className="rounded-t-[2rem] w-[96%] h-[92%] object-cover rounded-br-[2rem]" alt={label} />
      </div>
    </div>
  );
};

export default HoverPopupButton;
