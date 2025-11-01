import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  return (
    <Router>
      {/* Header Section */}
      <header className="bg-purple-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          
          {/* Left: Logo (smaller font) */}
          <h1 className="text-xl font-bold tracking-wide">ADLOOP365+</h1>

          {/* Center: Navigation Links */}
          <nav className="flex items-center space-x-8 bg-purple-600 px-6 py-2 rounded-lg shadow-md">
            <Link
              to="/"
              className="text-black bg-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-purple-100 transition duration-200"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-black bg-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-purple-100 transition duration-200"
            >
              About
            </Link>
          </nav>

          {/* Right: Login / Sign Up */}
          <div className="flex items-center space-x-4">
            <button className="hover:text-purple-200 transition">Login</button>
            <button className="border border-white rounded-lg px-4 py-1 font-semibold hover:bg-white hover:text-purple-700 transition duration-200">
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Main Section */}
      <main className="min-h-screen bg-gray-50 text-green-600">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-purple-100 text-center p-4 text-sm text-gray-700">
        © 2025 ADLOOP365+ Services. All rights reserved.
      </footer>
    </Router>
  );
}

export default App;
