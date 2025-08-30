import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("normal");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="App min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center px-6 py-4 shadow-md">
        <h1 className="text-2xl font-bold">My Portfolio</h1>

        <div className="space-x-2">
          <button
            onClick={() => setTheme("normal")}
            className="px-3 py-1 rounded-md border"
          >
            Normal
          </button>
          <button
            onClick={() => setTheme("dark")}
            className="px-3 py-1 rounded-md border"
          >
            Dark
          </button>
          <button
            onClick={() => setTheme("retro")}
            className="px-3 py-1 rounded-md border"
          >
            Retro
          </button>
          <button
            onClick={() => setTheme("futuristic")}
            className="px-3 py-1 rounded-md border"
          >
            Futuristic
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-4xl font-bold mb-4">Welcome to My Website 🚀</h2>
        <p className="max-w-xl">
          This is a simple homepage example. Switch between themes to see fonts
          and colors change instantly!
        </p>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center border-t">
        <p>© {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
