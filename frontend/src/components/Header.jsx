import { useEffect, useState } from "react";

function Header() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      setDarkMode(true);
      document.body.classList.add("bg-gray-900");
      document.body.classList.remove("bg-white");
    } else {
      document.body.classList.add("bg-white");
      document.body.classList.remove("bg-gray-900");
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.body.classList.remove("bg-gray-900");
      document.body.classList.add("bg-white");
      localStorage.setItem("theme", "light");
    } else {
      document.body.classList.remove("bg-white");
      document.body.classList.add("bg-gray-900");
      localStorage.setItem("theme", "dark");
    }

    setDarkMode(!darkMode);
  };

  return (
    <header className="flex justify-between items-center mb-8">
      <div>
        <h1 className="text-4xl font-bold text-blue-700">
          Student Mini Project Management Portal
        </h1>

        <p className="text-gray-500 mt-2">
          Manage all your project tasks in one place.
        </p>
      </div>

      <button
        onClick={toggleDarkMode}
        className="bg-gray-900 text-white px-5 py-2 rounded-lg hover:bg-black transition"
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
}

export default Header;