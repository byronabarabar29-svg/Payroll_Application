import React from "react";
import { NavLink, useLocation } from "react-router-dom";

const Navbar = () => {
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <nav className="navbar bg-base-100 border-b border-base-300 px-4 md:px-6 min-h-16">
      <div className="navbar-start gap-2 ml-20">
        <NavLink to={isAdmin ? "/admin/index" : "/"} className="text-xl font-bold text-primary">
          Logo
        </NavLink>
      </div>

      <div className="navbar-end gap-2">
          <div className="flex items-center gap-3 mr-25">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-base-content/60">Administrator Page</p>
            </div>
          </div>
      </div>
    </nav>
  );
};

export default Navbar;
