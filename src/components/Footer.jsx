import React from "react";

const Footer = () => {
  return (
    <div className="w-full flex items-start justify-between p-4 bg-amber-200">
      <div>
        <h2>Logo</h2>
      </div>
      <div className="flex gap-40">
        <ul className="flex flex-col gap-2">
          <li>contact</li>
          <li>contact</li>
          <li>contact</li>
          <li>contact</li>
          <li>contact</li>
        </ul>
        <ul className="flex flex-col gap-2">
          <li>contact</li>
          <li>contact</li>
          <li>contact</li>
          <li>contact</li>
          <li>contact</li>
        </ul>
        <ul className="flex flex-col gap-2">
          <li>contact</li>
          <li>contact</li>
          <li>contact</li>
          <li>contact</li>
          <li>contact</li>
        </ul>
      </div>
      <div>
        {" "}
        <button>sign in</button>
      </div>
    </div>
  );
};

export default Footer;
