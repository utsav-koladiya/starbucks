import React from "react";

const Navbar = () => {
  return (
    <div className="w-full shadow-md px-10 py-4 flex justify-between items-center bg-white">
      <div className="flex items-center gap-10">
        <img
        src="https://upload.wikimedia.org/wikipedia/en/d/d3/Starbucks_Corporation_Logo_2011.svg"          className="w-12"
        />

        <ul className="hidden md:flex gap-6 font-semibold text-gray-700">
          <li>MENU</li>
          <li>REWARDS</li>
          <li className="border-b-2 border-green-700 pb-1">GIFT CARDS</li>
        </ul>
      </div>

      <div className="flex items-center gap-5">
        <button className="flex items-center gap-2 text-gray-700">
          <span className="material-icons">location_on</span>
          Find a store
        </button>

        <button className="border border-black px-5 py-1 rounded-full">
          Sign in
        </button>

        <button className="bg-black text-white px-5 py-1 rounded-full">
          Join now
        </button>
      </div>
    </div>
  );
};

export default Navbar;
