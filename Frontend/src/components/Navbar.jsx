import { useState } from "react";
import { Menu, X, Train } from "lucide-react";
import { Link } from "react-router-dom";  // ✅ Import Link

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 glass-effect backdrop-blur-md bg-sidebar text-sidebar-foreground border-b border-sidebar-border px-6 py-4 flex items-center justify-between shadow-lg">
      {/* Logo + Title */}
      <div className="flex items-center space-x-3">
        <Train className="w-7 h-7 text-sidebar-primary glow-cyan" />
        <span className="text-xl font-bold tracking-wide">AI Train Control</span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex space-x-6 font-medium">
        <Link to="/" className="hover:text-sidebar-primary transition">Dashboard</Link>
        <Link to="/analytics" className="hover:text-sidebar-primary transition">Analytics</Link>
        <Link to="/settings" className="hover:text-sidebar-primary transition">Settings</Link>
      </div>

      {/* Mobile Menu Toggle */}
      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-sidebar border-t border-sidebar-border flex flex-col space-y-4 p-4 md:hidden shadow-lg">
          <Link to="/" className="hover:text-sidebar-primary transition" onClick={() => setIsOpen(false)}>Dashboard</Link>
          <Link to="/analytics" className="hover:text-sidebar-primary transition" onClick={() => setIsOpen(false)}>Analytics</Link>
          <Link to="/settings" className="hover:text-sidebar-primary transition" onClick={() => setIsOpen(false)}>Settings</Link>
        </div>
      )}
    </nav>
  );
}
