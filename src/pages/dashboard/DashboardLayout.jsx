import { useState, useEffect, createContext, useContext } from "react";
import Sidebar from "./Sidebar";
import "./DashboardLayout.css";

export const SidebarToggleContext = createContext(() => {});
export const useSidebarToggle = () => useContext(SidebarToggleContext);

function DashboardLayout({ panel, user, children }) {
  const [isOpen, setIsOpen] = useState(() => window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggle = () => setIsOpen((prev) => !prev);

  return (
    <SidebarToggleContext.Provider value={toggle}>
      <div className="dash-layout">
        <Sidebar
          panel={panel}
          user={user}
          isOpen={isOpen}
          onToggle={toggle}
        />
        <main
          className="dash-layout__main"
          style={{ marginLeft: isOpen ? "260px" : "64px" }}
        >
          {children}
        </main>
      </div>
    </SidebarToggleContext.Provider>
  );
}

export default DashboardLayout;