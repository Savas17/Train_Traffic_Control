import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import TrainDetails from "./pages/TrainDetails"; // ✅ import
import "./index.css";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Top Navbar */}
        <Navbar />

        {/* Sidebar + Main Content */}
        <div className="flex flex-1">
          <Sidebar />

          {/* Main Page Content */}
          <main className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/trains" element={<TrainDetails />} /> {/* ✅ added */}
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
