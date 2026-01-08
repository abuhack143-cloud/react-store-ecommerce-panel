import { Outlet, NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { BsInboxes } from "react-icons/bs";
import { BiHomeAlt2 } from "react-icons/bi";
import { useState } from "react";

export function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const darkBlue = "#003566";

  return (
    <div className="d-flex flex-column flex-md-row" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside
        className={`text-white z-3 ${sidebarOpen ? "d-block position-fixed top-0 bottom-0 end-0" : "d-none"} d-md-block`}
        style={{ width: "250px", backgroundColor: darkBlue }}
      >
        <div className="fs-4 fw-bold mb-4 d-flex justify-content-between p-3 border-bottom border-light">
          <div>لوحة التحكم</div>
          <div className="d-lg-none d-md-none">
            <button type="button" className="btn-close btn-close-white" onClick={() => setSidebarOpen(false)}></button>
          </div>
        </div>

        <nav className="nav flex-column px-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link mb-2 ${isActive ? "bg-white text-dark rounded px-2 py-1" : ""}text-white`
            }
            onClick={() => setSidebarOpen(false)}
          >
            <BiHomeAlt2 className="me-2" /> الرئيسية
          </NavLink>

          <NavLink
            to="/add-client"
            className={({ isActive }) =>
              `nav-link mb-2 ${isActive ? "bg-white text-dark rounded px-2 py-1" : ""}text-white`
            }
            onClick={() => setSidebarOpen(false)}
          >
            <BsInboxes className="me-2" /> إضافة زبون
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-grow-1 ms-md-0" style={{ marginLeft: "0", marginTop: "60px" }}>
        {/* Top Navbar */}
        <nav
          className="navbar px-3 py-3 position-absolute top-0 start-0 end-0 z-2 d-flex justify-content-between align-items-center"
          style={{ backgroundColor: darkBlue }}
        >
          <button className="btn text-white d-md-none" onClick={() => setSidebarOpen((prev) => !prev)}>
            <FaBars />
          </button>
          <span className="navbar-brand mb-0 h5 mx-auto text-white">لوحة التحكم</span>
          <div className="d-md-none" />
        </nav>

        {/* Page Content */}
        <div className="p-3" onClick={() => setSidebarOpen(false)}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
