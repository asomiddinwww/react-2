import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="flex flex-col h-[729px] w-full justify-between text-center">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;
