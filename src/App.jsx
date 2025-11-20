import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/blog";
import Login from "./pages/Login";
import Errorr from "./pages/Errorr";
import UserDetail from "./pages/detailPage";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="blog" element={<Blog />} />

          <Route path="users/:id" element={<UserDetail />} />
        </Route>

        <Route path="login" element={<Login />} />
        <Route path="*" element={<Errorr />} />
      </Routes>
    </>
  );
};

export default App;
