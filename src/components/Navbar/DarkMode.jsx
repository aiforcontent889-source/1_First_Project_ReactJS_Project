import { useState, useEffect } from 'react';
import lightButton from "../../assets/website/Light.png";
import darkButton from "../../assets/website/Dark.png";

const DarkMode = () => {
  const [theme, settheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );
  const element = document.documentElement; // html element 
  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme, element]);
  return (
    <div className='relative '>
      <img src={lightButton} alt="light"
        onClick={() => settheme(theme === "dark" ? "light" : "dark")}
        className={`w-18 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all absolute right-0 z-10 duration-300  ${theme === "dark"? "opacity-0" : "opacity-100"} `} />
      <img src={darkButton} alt="dark"
        onClick={() => settheme(theme === "light" ? "dark" : "light")}
        className='w-18 cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 ' />
    </div>
  )
}

export default DarkMode