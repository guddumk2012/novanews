import { FiArrowUpRight } from "react-icons/fi"

const StorySection = ({ title, dark, category }) => {

  const categoryImages = {

    technology:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop",

    science:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1200&auto=format&fit=crop",

    business:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",

    sports:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop",

    world:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?q=80&w=1200&auto=format&fit=crop",

    weather:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1200&auto=format&fit=crop"

  }

  return (

    <div className={`mt-24 rounded-[40px] p-8 md:p-12 ${dark ? 'bg-[#111111]' : ''}`}>

      {/* TITLE */}

      <div className="flex items-center justify-between mb-10">

        <h1 className={`text-4xl md:text-5xl font-black capitalize ${dark ? 'text-white' : 'dark:text-white'}`}>
          {title}
        </h1>

        <button className="bg-orange-500 hover:bg-orange-600 transition-all text-white px-6 py-3 rounded-full flex items-center gap-2">
          Explore More
          <FiArrowUpRight />
        </button>

      </div>

      {/* BIG CARD */}

      <div className="relative rounded-[35px] overflow-hidden mb-8">

        <img
          src={categoryImages[category]}
          className="w-full h-[500px] object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />

        <div className="absolute bottom-0 left-0 p-8 md:p-10 text-white max-w-3xl">

          <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4 capitalize">
            Major {category} updates changing the future globally
          </h1>

          <p className="text-gray-300 leading-relaxed mb-6">
            Latest developments and breaking stories related to {category} are currently dominating global discussions.
          </p>

        </div>

        <button className="absolute bottom-6 right-6 bg-black/80 hover:bg-orange-500 transition-all text-white p-5 rounded-[25px] text-3xl">
          <FiArrowUpRight />
        </button>

      </div>

      {/* SMALL CARDS */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

        {[1,2,3,4].map((item)=>(

          <div
            key={item}
            className="bg-white dark:bg-[#1a1a1a] rounded-[28px] overflow-hidden hover:-translate-y-1 transition-all shadow-sm"
          >

            <div className="relative">

              <img
                src={`https://picsum.photos/400/300?random=${item+20}`}
                className="w-full h-44 object-cover"
              />

              <button className="absolute bottom-3 right-3 bg-black/80 text-white p-3 rounded-2xl text-xl">
                <FiArrowUpRight />
              </button>

            </div>

            <div className="p-4">

              <h2 className="font-bold text-lg leading-snug dark:text-white capitalize">
                Trending {category} stories gaining attention
              </h2>

            </div>

          </div>

        ))}

      </div>

    </div>

  )
}

export default StorySection