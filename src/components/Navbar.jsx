import { FiMoon, FiSun } from "react-icons/fi"
import { useEffect, useState } from "react"

const Navbar = ({ setCategory }) => {

  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {

    const savedTheme = localStorage.getItem("theme")

    if(savedTheme === "dark"){
      setDarkMode(true)
      document.documentElement.classList.add("dark")
    }

  }, [])

  useEffect(() => {

    if(darkMode){
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    }

    else{
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }

  }, [darkMode])

  return (

    <nav className="w-full bg-[#f5f5f5] dark:bg-black border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">

        {/* LOGO */}

        <h1 className="text-3xl font-black tracking-tight dark:text-white">
          NovaNews
        </h1>

        {/* NAVIGATION */}

        <div className="hidden md:flex items-center gap-10 text-sm font-semibold dark:text-gray-200">

          <button onClick={() => setCategory("technology")}>
            Technology
          </button>

          <button onClick={() => setCategory("science")}>
            Science
          </button>

          <button onClick={() => setCategory("business")}>
            Business
          </button>

          <button onClick={() => setCategory("sports")}>
            Sports
          </button>

          <button onClick={() => setCategory("world")}>
            World
          </button>

          <button onClick={() => setCategory("weather")}>
            Weather
          </button>

        </div>

        {/* DARK MODE */}

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="text-2xl dark:text-white"
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>

      </div>

    </nav>

  )
}

export default Navbar