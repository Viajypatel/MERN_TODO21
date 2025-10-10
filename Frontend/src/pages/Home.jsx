import React from "react";
import TodoPage from "./TodoPage";
import Navbar from "../component/Navbar";

function Home() {
  return (
    <div className="flex flex-col  bg-gray-50">
      {/* Navbar at top */}
      <Navbar />

      {/* Main Content Section */}
      <main className="flex-grow px-4 sm:px-6 md:px-10 py-6 flex justify-center">
        <div className="w-full max-w-6xl bg-white rounded-2xl shadow-md p-4 sm:p-6 md:p-8">
          <TodoPage />
        </div>
      </main>

      {/* Optional footer (optional for future use) */}
      <footer className="text-center text-gray-500 text-sm py-3 border-t mt-4">
        © {new Date().getFullYear()} Task Manager — All rights reserved
      </footer>
    </div>
  );
}

export default Home;
