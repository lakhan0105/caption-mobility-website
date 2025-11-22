import { Menu } from "lucide-react";
import React from "react";

function SmallNav() {
  return (
    <div className="h-[70px] flex items-center justify-between pl-3 pr-2 bg-white/80 backdrop-blur-md">
      {/* LOGO */}{" "}
      <div>
        <img src="src/assets/logo.png" alt="logo" width={"50px"} />{" "}
      </div>
      {/* HAMBURGER */}
      <button className="pointer">
        {" "}
        <Menu className="text-[#040404] hover:text-[#02CD5A] transition" />{" "}
      </button>{" "}
    </div>
  );
}

export default SmallNav;
