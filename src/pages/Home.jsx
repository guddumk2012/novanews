import { useState } from "react"

import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import StorySection from "../components/StorySection"
import Footer from "../components/Footer"

const Home = () => {

  const [category, setCategory] = useState("technology")

  const [search, setSearch] = useState("")

  const categories = [
    "technology",
    "science",
    "business",
    "sports",
    "world",
    "weather"
  ]

  const handleSearch = () => {

    const foundCategory = categories.find((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    )

    if(foundCategory){
      setCategory(foundCategory)
    }

  }

  return (

    <div className="bg-[#f5f5f5] dark:bg-black min-h-screen transition-all duration-500">

      {/* NAVBAR */}

      <Navbar setCategory={setCategory} />

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* HEADING */}

        <div className="text-center mb-20 mt-8">

          <p className="text-orange-500 font-semibold mb-4">
            Modern Editorial Platform
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight max-w-5xl mx-auto dark:text-white">
            Find News that Meet With Your Needs
          </h1>

          {/* SEARCH BAR */}

          <div className="mt-10 flex justify-center">

            <div className="bg-white dark:bg-[#111111] w-full max-w-2xl rounded-full p-3 flex items-center shadow-sm border border-gray-200 dark:border-gray-800">

              <input
                type="text"
                placeholder="Search categories like technology, weather, sports..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent outline-none px-5 py-3 text-lg dark:text-white"
              />

              <button
                onClick={handleSearch}
                className="bg-orange-500 hover:bg-orange-600 transition-all text-white px-8 py-4 rounded-full font-semibold"
              >
                Search
              </button>

            </div>

          </div>

        </div>

        {/* HERO */}

        <Hero category={category} />

        {/* SECTIONS */}

        <StorySection
          title={`${category} Latest`}
          category={category}
        />

        <StorySection
          title={`${category} Popular`}
          category={category}
          dark={true}
        />

        <StorySection
          title={`${category} Highlights`}
          category={category}
        />

      </div>

      {/* FOOTER */}

      <Footer />

    </div>

  )
}

export default Home