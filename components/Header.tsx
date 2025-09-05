import { faBell, faSignOutAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

function Header() {
  return (
    <div className="flex items-center justify-end p-2 border-b-1 border-[#ffffff33]" style={{ width: "100%" }}>
      <div className="flex items-center gap-2">
        <input type="text" placeholder="Search" className="p-2 text-sm border border-[#ffffff33] rounded-md" />
        <div className="w-[30px] h-[30px] cursor-pointer flex items-center p-2 hover:bg-[#ffffff33] rounded">
          <FontAwesomeIcon icon={faBell} />
        </div>
        <div className="w-[30px] h-[30px] cursor-pointer flex items-center p-2 hover:bg-[#ffffff33] rounded">
          <FontAwesomeIcon icon={faSignOutAlt} />
        </div>
        <div className="w-8 h-8 rounded-full bg-[#df507b]"></div>
      </div>
    </div>
  );
}

export default Header;
