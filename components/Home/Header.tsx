"use client";
import { Asterisk, ChevronDown, Globe } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [openLangMenu, setOpenLangMenu] = useState<boolean>(false);
  const [lang, setLang] = useState<string>("Eng");
  const [active, setActive] = useState("Home");
  const menuItems = ["Home", "Properties", "About Us", "Contact"];
  return (
    <header className="w-full bg-white mt-11 mb-[46px] ">
      <div className="flex justify-between items-center">
        <div className="flex gap-2 font-Plus-Jakarta-Sans items-center">
          <Asterisk strokeWidth={5} className="size-[29px] text-primary" />
          <h1 className="text-primary font-bold text-2xl ">HomeFinder</h1>
        </div>
        <div className="">
          <ul className="flex items-center justify-between ">
            {menuItems.map((item) => (
              <li
                key={item}
                onClick={() => setActive(item)}
                className={`font-semibold cursor-pointer text-[20px] ml-[44px] ${
                  active === item ? "text-secondary" : "text-titles"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-5 items-center font-Poppins">
          <div
            onClick={() => setOpenLangMenu((prev) => !prev)}
            className="flex text-titles items-center relative cursor-pointer"
          >
            <Globe className="text-[#898989] size-[25px]" />
            <div className="text-[20px] font-medium p-2.5 leading-[20px]">
              {lang}
            </div>
            <ChevronDown
              className={` w-5 h-5 
              }`}
            />
            <ul
              className={`absolute w-24 bg-primary  top-9 flex flex-col text-center transition-all duration-300 rounded-md overflow-hidden ${
                openLangMenu
                  ? "opacity-100 top-10"
                  : "opacity-0 pointer-events-none"
              }`}
              id="lang-menu"
            >
              <li className="font-bold" onClick={() => setLang("EN")}>
                English
              </li>
              <li className="font-bold" onClick={() => setLang("عربي")}>
                العربية
              </li>
            </ul>
          </div>
          <button className="cursor-pointer p-2.5 text-center rounded-[4px] w-[120px] h-[50px] border-2 border-primary">
            sign up
          </button>
          <button className="cursor-pointer p-2.5 text-center rounded-[4px] w-[120px] h-[50px] bg-primary text-white">
            sign in
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
