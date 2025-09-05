import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faPeopleGroup, faSignOutAlt, faUser } from "@fortawesome/free-solid-svg-icons";

interface SideBarList {
  name: string;
  link: string;
  icon: React.ReactNode;
}

function NavBar({ sidebarList }: { sidebarList: SideBarList[] }) {
  const route = useRouter();

  const [open, setOpen] = useState(false);

  // Helper function
  function handleNavigation(link: string) {
    if (link === "/admin/logout") {
      route.push("/");
    } else {
      route.push(link);
    }
  }
  return (
    <div
      className={`flex flex-col items-center justify-between p-2 border-r-1 border-[#ffffff33] transition-all duration-300 ease-in-out ${
        open ? "w-[220px]" : "w-[60px]"
      }`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between p-2">
          <div className="text-lg font-bold text-[#df507b] flex gap-2">
            <span>
              <FontAwesomeIcon icon={faPeopleGroup} />
            </span>
            {open && <span>Vrddhi-Pro</span>}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {sidebarList.map((item) => (
            <div
              key={item.name}
              className={`flex gap-2 ${open ? "w-[200px]" : ""} cursor-pointer px-4 py-2 hover:bg-[#4a8ecd] hover:text-white rounded `}
              onClick={() => handleNavigation(item.link)}
            >
              <div className="w-4">{item.icon}</div>
              {open && <div className="text-sm">{item.name}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NavBar;
