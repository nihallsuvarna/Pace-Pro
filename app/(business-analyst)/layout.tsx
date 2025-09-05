"use client";

import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import {
  faCog,
  faFileAlt,
  faGauge,
  faGraduationCap,
  faPeopleGroup,
  faProjectDiagram,
  faSignOutAlt,
  faTasks,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Layout({ children }: { children: React.ReactNode }) {
  const sidebarList: { name: string; link: string; icon: React.ReactNode }[] = [
    {
      name: "Dashboard",
      link: "/admin/dashboard",
      icon: <FontAwesomeIcon icon={faGauge} />,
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
      name: "Projects",
      link: "/admin/projects",
      icon: <FontAwesomeIcon icon={faProjectDiagram} />,
    },
    {
      name: "Tasks",
      link: "/admin/tasks",
      icon: <FontAwesomeIcon icon={faTasks} />,
    },
    {
      name: "Teams",
      link: "/admin/teams",
      icon: <FontAwesomeIcon icon={faPeopleGroup} />,
    },
    {
      name: "Reports",
      link: "/admin/reports",
      icon: <FontAwesomeIcon icon={faFileAlt} />,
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
      <div className="flex flex-col w-screen">
        <Header />
        <main>{children}</main>
      </div>
    </div>
  );
}
