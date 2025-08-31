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

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>({ email: "test@gmail.com", roles: [{ name: "test" }] });
  const [loading, setLoading] = useState(true);
  console.log("enter to admin dashboard");

  useEffect(() => {
    // Fetch user data to verify admin access
    const fetchUserData = async () => {
      try {
        const token = document.cookie
          .split("; ")
          .find((row) => row.startsWith("token="))
          ?.split("=")[1];

        if (!token) {
          router.push("/");
          return;
        }

        const response = await axios.get("/api/admin", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 200) {
          setUser((response.data as { user: User }).user);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        router.push("/");
      } finally {
        setLoading(false);
      }
    };
    console.log("admin dashboard");
    fetchUserData();
  }, [router]);

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      {user && (
        <div className="bg-white p-4 rounded shadow">
          <p className="mb-2">Welcome, {user.email}</p>
          <p className="text-sm text-gray-600">Role: {user.roles.map((role) => role.name).join(", ")}</p>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">User Management</h2>
          <p className="text-sm text-gray-600">Manage users and their roles</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Project Overview</h2>
          <p className="text-sm text-gray-600">View all projects and their status</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">System Settings</h2>
          <p className="text-sm text-gray-600">Configure system settings</p>
        </div>
      </div>
    </div>
  );
}
