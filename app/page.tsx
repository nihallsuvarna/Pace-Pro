"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { isValidEmail } from "../utils/isValidEmail";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPeopleGroup } from "@fortawesome/free-solid-svg-icons";

export default function Page() {
  const router = useRouter();
  // Hooks to handle Login functionality can be added here in the future
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Function to handle form submission
  const handleSubmit = async () => {
    if (!isValidEmail(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (password.length < 8 || password.length > 20) {
      alert("Password must be between 8 and 20 characters.");
      return;
    }
    try {
      const response = await axios.post("/api/sign-in", { email, password });
      console.log(response, "response");

      if (response.status === 200) {
        // Redirect to the appropriate dashboard based on user role
        const redirectUrl = (response.data as { redirectUrl: string }).redirectUrl || "/developer/dashboard";
        console.log(redirectUrl, "redirectUrl");
        router.push(redirectUrl);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen space-x-8 text-black">
      {/* Right Side*/}{" "}
      <div className="flex flex-col items-center justify-center gap-10 p-6 bg-white rounded-lg shadow-lg">
        <div className="flex flex-col items-center gap-4">
          <input
            type="email"
            className="border p-2 w-100 rounded-sm focus:outline-none text-sm"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
          <input
            type="password"
            className="border p-2 w-100 rounded-sm text-sm focus:outline-none"
            placeholder="password"
            min={8}
            max={20}
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>
        <button
          className="border border-[#4a8ecd] w-100 p-2 bg-[#4a8ecd] text-white cursor-pointer hover:bg-blue-600 transition-colors duration-300 rounded-sm"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>
      {/* Left Side*/}{" "}
      <div>
        <h1 className="text-2xl font-bold text-[#df5179]">
          Welcome to{" "}
          <span className="rounded p-2 bg-[#df5179] text-white">
            {" "}
            <FontAwesomeIcon icon={faPeopleGroup} /> Vrddhi-Pro{" "}
          </span>
        </h1>
        <p className="mt-2 text-[#fff]">Your one-stop solution for managing your projects efficiently.</p>
      </div>
    </div>
  );
}
