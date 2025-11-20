import React from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="w-full p-4 flex items-center justify-between shadow-2xl">
      <div>
        <div>
          <img
            className="w-11"
            src="https://img.freepik.com/free-vector/bird-colorful-gradient-design-vector_343694-2506.jpg"
            alt="Logo"
          />
        </div>
      </div>
      <div>
        <ul className="flex items-center justify-center gap-5">
          <li className="p-2 rounded-2xl">
            <NavLink
             className={({ isActive, isPending }) =>
                isPending ? "" : isActive ? "bg-amber-400 p-1.5 rounded-2xl flex text-center text-white" : "text-black p-1.5 rounded-2xl flex text-center"
              }
              to={"/home"}
            >
              Home
            </NavLink>
          </li>
          <li className="p-2 rounded-2xl">
            <NavLink
             className={({ isActive, isPending }) =>
                isPending ? "" : isActive ? "bg-amber-400 p-1.5 rounded-2xl flex text-center text-white" : "text-black p-1.5 rounded-2xl flex text-center"
              }
              to={"/about"}
            >
              About
            </NavLink>
          </li>
          <li className="p-2 rounded-2xl">
            <NavLink
              className={({ isActive, isPending }) =>
                isPending ? "" : isActive ? "bg-amber-400 p-1.5 rounded-2xl flex text-center text-white" : "text-black p-1.5 rounded-2xl flex text-center"
              }
              to={"/contact"}
            >
              Contact
            </NavLink>
          </li>
          <li className="p-2 rounded-2xl">
            <NavLink
              className={({ isActive, isPending }) =>
                isPending ? "" : isActive ? "bg-amber-400 p-1.5 rounded-2xl flex text-center text-white" : "text-black p-1.5 rounded-2xl flex text-center"
              }
              to={"/blog"}
            >
              Blog
            </NavLink>
          </li>
        </ul>
      </div>
      <div>
        <Link to={"/login"}>
        <button className="cursor-pointer"> Sign up</button>
        </Link>
      </div>
    </div>
  );
};

export default Header;
