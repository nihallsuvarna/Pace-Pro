"use client";

import NavBar from "@/components/NavBar";
import { faCog, faGauge, faGraduationCap, faProjectDiagram, faSignOutAlt, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Layout({ children }: { children: React.ReactNode }) {
  const sidebarList: { name: string; link: string; icon: React.ReactNode }[] = [
    {
      name: "Dashboard",
      link: "/admin/dashboard",
      icon: <FontAwesomeIcon icon={faGauge} />,
    },
    {
      name: "Projects",
      link: "/admin/projects",
      icon: <FontAwesomeIcon icon={faProjectDiagram} />,
    },
    {
      name: "Users",
      link: "/admin/users",
      icon: <FontAwesomeIcon icon={faUser} />,
    },
    {
      name: "Roles",
      link: "/admin/roles",
      icon: <FontAwesomeIcon icon={faGraduationCap} />,
    },
    {
      name: "Settings",
      link: "/admin/settings",
      icon: <FontAwesomeIcon icon={faCog} />,
    },
  ];

  return (
    <div className="flex h-screen">
      <NavBar sidebarList={sidebarList} />
      <main>{children}</main>
    </div>
  );
}
