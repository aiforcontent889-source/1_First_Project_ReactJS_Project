import Logo from "../../assets/logo/SThea.png";
import { IoMdSearch } from "react-icons/io";
import { GiLoveSong } from "react-icons/gi";
import DarkMode from "./DarkMode"

const Navbar = () => {
  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 
    relative z-40">
      {/* upper Navbar */}
      <div className="bg-[#16C6E5]/50 py-2 sm:py-1">
        <div className="container flex justify-between items-center">
          <div>
            <a href="#" className="font-bold text-2xl sm:text-3xl flex gap-2">
              <img className="w-12" src={Logo} alt="Logo" />
              S-Thea Official
            </a>
          </div>

          {/* search bar */}
          <div className="flex justify-center items-center gap-4">
            <div className="group relative hidden sm:block">
              <input type="text" placeholder="search" className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-full border border-gray-200 px-2 py-1 focus:outline-none focus:border-1 focus:border-[#16C6E5]" />
              <IoMdSearch className="text-white-500 group-hover:text-[#16C6E5] absolute top-1/2 -translate-y-1/2 right-3" />
            </div>

            {/* order button */}
            <button onClick={() => alert("Welcome to S-Thea!")} className="bg-gradient-to-r from-[#16C6E5] to-[#00BFFF] text-white transition-all duration-200 py-1 px-4 rounded-full hover:scale-105 hover:shadow-lg flex items-center gap-3 group ">
              <span className="group-hover:block hidden transition-all duration-200">Best Song</span>
              <GiLoveSong className="text-xl text-white drop-shadow-sm cursor-pointer" />
            </button>

            {/* Darkmode Switch */}
            <div>
               <DarkMode />
            </div>
          </div>
        </div>
      </div>
      {/* lower Navbar */}
      <div></div>
    </div>
  );
};

export default Navbar;