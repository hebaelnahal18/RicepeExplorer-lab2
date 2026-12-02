// import React from 'react'

import { NavLink } from "react-router";

function Navbar() {
  return (
    <>
<nav dir="rtl" className="w-full bg-white  px-6 py-4">
  <div className="max-w-6xl mx-auto flex flex-row-reverse items-center justify-between">
  
    <a href="#home" className="text-2xl font-bold text-gray-900">
      <span className="text-orange-500">Recipe</span>Explorer
    </a>

    <ul className="flex items-center gap-6 text-gray-500 font-medium">
      <li>
        <NavLink to="/" className="hover:text-orange-500 transition-colors">
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/category" className="hover:text-orange-500 transition-colors">
          Category
        </NavLink>
      </li>
    </ul>
  </div>
</nav>
</>
  );
}

export default Navbar;
