"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

interface User {
  email: string;
  roles: Array<{
    name: string;
  }>;
}

export default function DeveloperDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  //   useEffect(() => {
  //     // Fetch user data to verify developer access
  //     const fetchUserData = async () => {
  //       try {
  //         const userId = document.cookie
  //           .split("; ")
  //           .find((row) => row.startsWith("userId="))
  //           ?.split("=")[1];

  //         if (!userId) {
  //           router.push("/");
  //           return;
  //         }

  //         const response = await axios.get("/api/developer", {
  //           headers: {
  //             Authorization: `Bearer ${userId}`,
  //           },
  //         });
  //         console.log(response, "response");
  //         if (response.status === 200) {
  //           setUser((response.data as { user: User }).user);
  //         }
  //       } catch (error) {
  //         console.error("Error fetching user data:", error);
  //         router.push("/");
  //       } finally {
  //         setLoading(false);
  //       }
  //     };

  //     fetchUserData();
  //   }, [router]);

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Developer Dashboard</h1>
      {user && (
        <div className="bg-white p-4 rounded shadow">
          <p className="mb-2">Welcome, {user.email}</p>
          <p className="text-sm text-gray-600">Role: {user.roles.map((role) => role.name).join(", ")}</p>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">My Tasks</h2>
          <p className="text-sm text-gray-600">View and manage your assigned tasks</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Time Tracking</h2>
          <p className="text-sm text-gray-600">Track time spent on tasks</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Code Repository</h2>
          <p className="text-sm text-gray-600">Access project repositories</p>
        </div>
      </div>
    </div>
  );
}
