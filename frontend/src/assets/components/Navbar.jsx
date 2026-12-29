import React from "react";
import { NavLink, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <nav className="navbar bg-base-100 border-b border-base-300 px-4 md:px-6 min-h-16">
      <div className="navbar-start gap-2">
        <NavLink to={isAdmin ? "/admin/index" : "/"} className="text-xl font-bold text-primary">
          Payroll
        </NavLink>
        {isAdmin && <span className="badge badge-outline badge-sm hidden sm:inline-flex">Admin</span>}
      </div>

      {!isAdmin && (
        <div className="navbar-center hidden md:flex gap-6 text-sm font-medium">
          <NavLink to="/" className="link link-hover">Home</NavLink>
          <a href="#about" className="link link-hover">About</a>
          <a href="#contact" className="link link-hover">Contact</a>
        </div>
      )}

      <div className="navbar-end gap-2">
        {isAdmin ? (
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium leading-tight">Admin User</p>
              <p className="text-xs text-base-content/60">Administrator</p>
            </div>
            <div className="avatar placeholder">
              <div className="bg-primary text-primary-content w-9 rounded-full">
                <span className="text-sm">A</span>
              </div>
            </div>
          </div>
        ) : (
          <NavLink to="/" className="btn btn-primary btn-sm">Login</NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
