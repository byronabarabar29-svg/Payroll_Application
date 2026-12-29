import React from "react";
import Navbar from "./../components/Navbar.jsx";
import Footer from "./../components/Footer.jsx";
import { Outlet, useLocation } from "react-router-dom";

const RootLayout = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <Outlet />
      <Footer/>
    </div>
  );
};

export default RootLayout;
