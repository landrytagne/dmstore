
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


interface NouveauProps {
  darkMode: boolean;
}

const Nouveaute : React.FC<NouveauProps> = ({ darkMode }) =>  {



          const newProducts = [
    {
      id: 5,
      name: "Chemisier Floral",
      price: "49,99 €",
      image:
        "https://readdy.ai/api/search-image?query=Floral%20pattern%20blouse%20on%20a%20minimalist%20white%20background%2C%20high%20fashion%20clothing%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20luxury%20fashion%20item%20displayed%20on%20invisible%20mannequin&width=300&height=400&seq=5&orientation=portrait",
      date: "10 Juin 2025",
      category: "Vêtements",
    },
    {
      id: 6,
      name: "Perruque Blonde Longue",
      price: "149,99 €",
      image:
        "https://readdy.ai/api/search-image?query=Long%20blonde%20wig%20with%20natural%20waves%20on%20a%20minimalist%20white%20background%2C%20high%20quality%20hair%20product%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20luxury%20beauty%20item%20displayed%20on%20mannequin%20head&width=300&height=400&seq=6&orientation=portrait",
      date: "5 Juin 2025",
      category: "Perruques",
    },
    {
      id: 7,
      name: "Boucles d'Oreilles",
      price: "29,99 €",
      image:
        "https://readdy.ai/api/search-image?query=Elegant%20gold%20earrings%20on%20a%20minimalist%20white%20background%2C%20high-end%20jewelry%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20luxury%20accessory%20item%20displayed%20elegantly&width=300&height=400&seq=7&orientation=portrait",
      date: "1 Juin 2025",
      category: "Accessoires",
    },
    {
      id: 8,
      name: "Rouge à Lèvres Mat",
      price: "19,99 €",
      image:
        "https://readdy.ai/api/search-image?query=Luxury%20matte%20lipstick%20in%20elegant%20packaging%20on%20a%20minimalist%20white%20background%2C%20high-end%20beauty%20product%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20cosmetic%20item%20displayed%20elegantly&width=300&height=400&seq=8&orientation=portrait",
      date: "28 Mai 2025",
      category: "Beauté",
    },
  ];
  return (
    
    <section className={`py-16 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
          <div className="container px-4 mx-auto">
            <h2 className="mb-12 text-3xl font-bold text-center">Nouveautés</h2>
            <Swiper
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1}
              navigation
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                768: {
                  slidesPerView: 3,
                },
                1024: {
                  slidesPerView: 4,
                },
              }}
              className="new-products-swiper"
            >
              {newProducts.map((product) => (
                <SwiperSlide key={product.id}>
                  <div
                    className={`rounded-lg overflow-hidden shadow-lg ${darkMode ? "bg-gray-800" : "bg-white"} h-full`}
                  >
                    <div className="relative overflow-hidden h-80">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="object-cover object-top w-full h-full"
                      />
                      <div className="absolute top-0 left-0 p-2">
                        <span className="px-2 py-1 text-xs font-bold text-white bg-green-500 rounded">
                          Nouveau
                        </span>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 flex justify-between p-2 text-white bg-gradient-to-t from-black/70 to-transparent">
                        <span className="text-sm font-medium">
                          {product.category}
                        </span>
                        <span className="text-sm">{product.date}</span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="mb-1 text-lg font-semibold">
                        {product.name}
                      </h3>
                      <p
                        className={`text-lg font-bold ${darkMode ? "text-rose-300" : "text-rose-600"}`}
                      >
                        {product.price}
                      </p>
                      <button
                        className={`mt-3 w-full py-2 ${darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"} text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                      >
                        Ajouter au panier
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
  )
}

export default Nouveaute