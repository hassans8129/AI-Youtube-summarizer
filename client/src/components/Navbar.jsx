import React from "react";

function Navbar() {
  return (
    <>
      <nav className="bg-gray-800 p-4 flex items-center justify-between">
        <h1 className="bg-gray text-white text-3xl font-bold">summaryApp</h1>
        <ul className="flex space-x-10">
          <li>
            <a href="/" className="text-white hover:text-gray-300">
              Home
            </a>
          </li>
          <li>
            <a href="/" className="text-white hover:text-gray-300">
              Summaries
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
