import { FiArrowUpRight } from "react-icons/fi"

const Hero = ({ category }) => {

  const categoryImages = {

    technology:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",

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

    <div className="grid lg:grid-cols-[1.5fr_0.8fr] gap-8 mt-12 items-start">

      {/* FEATURE */}

      <div className="relative rounded-[35px] overflow-hidden">

        <img
          src={categoryImages[category]}
          className="w-full h-[620px] object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

        <div className="absolute bottom-0 p-8 md:p-10 text-white max-w-2xl">

          <p className="text-sm mb-4 text-gray-300 capitalize">
            {category} • 5 min read
          </p>

          <h1 className="text-5xl md:text-6xl font-black leading-tight capitalize">
            
          </h1>

          <button className="mt-8 bg-orange-500 hover:bg-orange-600 transition-all p-5 rounded-full text-2xl">
            <FiArrowUpRight />
          </button>

        </div>

      </div>

      {/* SIDEBAR */}

      <div className="flex flex-col gap-5">

        {[1,2,3,4].map((item)=>(

          <div
            key={item}
            className="bg-white dark:bg-[#111111] rounded-[28px] p-4 flex gap-4 items-center shadow-sm hover:-translate-y-1 transition-all"
          >

            <img
              src={`https://picsum.photos/300/300?random=${item}`}
              className="w-24 h-24 rounded-2xl object-cover"
            />

            <div className="flex-1">

              <p className="text-xs text-gray-500 mb-2 capitalize">
                {category} News
              </p>

              <h2 className="font-bold text-lg leading-snug dark:text-white capitalize">
                Latest {category} updates trending online
              </h2>

            </div>

          </div>

        ))}

      </div>

    </div>

  )
}

export default Hero