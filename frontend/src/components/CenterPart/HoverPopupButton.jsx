const HoverPopupButton = ({ link,img ,label, icon: Icon }) => {
  return (
    <div className="relative flex items-center justify-center group">
      {/* Main button */}
      <div
        className="p-3 py-8 rounded-full text-white shadow-md transition 
                   group-hover:-translate-y-7 group-hover:text-yellow-400 group-hover:rotate-12 cursor-pointer"
        onClick={() => window.open(link, "_blank")}
      >
        <Icon size={32} />
      </div>

      <div
        className="absolute -top-36 -z-10 group-hover:z-0 rounded-t-[2rem] rounded-br-[2rem] translate-x-5 left-1/2 transform 
                   bg-gray-900 text-white w-80 h-44 flex items-center justify-center
                   shadow-lg text-sm cursor-pointer opacity-0 group-hover:opacity-100
                   transition-all  duration-700 group-hover:-translate-y-5"
        onClick={() => window.open(link, "_blank")}
      >
        <img src={img} className="rounded-t-3xl w-96 h-48 object-cover rounded-br-3xl" alt="" />
      </div>
    </div>
  );
};

export default HoverPopupButton;
