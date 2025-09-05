"use client";

import Header from "@/components/Header";
import NavBar from "@/components/NavBar";
import {
  faClock,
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
      link: "/developer/dashboard",
      icon: <FontAwesomeIcon icon={faGauge} />,
    },
    {
      name: "Projects",
      link: "/developer/projects",
      icon: <FontAwesomeIcon icon={faProjectDiagram} />,
    },
    {
      name: "Tasks",
      link: "/developer/tasks",
      icon: <FontAwesomeIcon icon={faTasks} />,
    },
    {
      name: "Reports",
      link: "/developer/reports",
      icon: <FontAwesomeIcon icon={faFileAlt} />,
    },
    {
      name: "Timesheet",
      link: "/developer/timesheet",
      icon: <FontAwesomeIcon icon={faClock} />,
    },
    {
      name: "Settings",
      link: "/developer/settings",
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
