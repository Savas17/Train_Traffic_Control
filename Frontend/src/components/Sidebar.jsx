import { Home, BarChart2, Settings, Train } from "lucide-react";
import { Link, useLocation } from "react-router-dom";  // ✅ Import Link + useLocation


export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="hidden md:flex flex-col w-64 glass-effect backdrop-blur-md bg-sidebar text-sidebar-foreground border-r border-sidebar-border p-4 min-h-screen justify-between">
      <div>
        {/* Logo */}
        <div className="flex items-center space-x-2 mb-6">
          <Home className="w-5 h-5 text-sidebar-primary glow-cyan" />
          <span className="text-lg font-bold">Control Panel</span>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col space-y-4">
          <Link
            to="/"
            className={`flex items-center space-x-2 px-2 py-1 rounded-md transition ${location.pathname === "/" ? "text-sidebar-primary font-semibold" : "hover:text-sidebar-primary"
              }`}
          >
            <Home className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>

          <Link
            to="/analytics"
            className={`flex items-center space-x-2 px-2 py-1 rounded-md transition ${location.pathname === "/analytics" ? "text-sidebar-primary font-semibold" : "hover:text-sidebar-primary"
              }`}
          >
            <BarChart2 className="w-5 h-5" />
            <span>Analytics</span>
          </Link>

          <Link
            to="/settings"
            className={`flex items-center space-x-2 px-2 py-1 rounded-md transition ${location.pathname === "/settings" ? "text-sidebar-primary font-semibold" : "hover:text-sidebar-primary"
              }`}
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </Link>
        </nav>
      </div>
      {/* Train Details at the bottom */}
      <div className="mb-2">
        <Link
          to="/trains"
          className={`flex items-center space-x-2 px-2 py-2 rounded-md transition w-full justify-center border border-cyan-700 bg-cyan-900/40 hover:bg-cyan-800/60 shadow-lg ${location.pathname === "/trains" ? "text-sidebar-primary font-semibold" : "hover:text-sidebar-primary"
            }`}
        >
          <Train className="w-5 h-5" />
          <span>Train Details</span>
        </Link>
      </div>
    </aside>
  );
}
