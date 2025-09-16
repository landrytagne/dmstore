import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

interface TestimonialProps {
  darkMode: boolean;
}

const Testimonial: React.FC<TestimonialProps> = ({ darkMode }) => {
  const testimonials = [
    {
      id: 1,
      name: "Sophie Martin",
      rating: 5,
      date: "15 Mai 2025",
      comment:
        "J'adore la qualité des vêtements de DMStore. Ma robe est exactement comme sur la photo et la livraison a été très rapide !",
      image:
        "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20smiling%20young%20woman%20with%20natural%20makeup%20and%20neutral%20background%2C%20warm%20lighting%2C%20friendly%20expression%2C%20business%20casual%20attire%2C%20high%20quality%20portrait%20photography&width=100&height=100&seq=9&orientation=squarish",
    },
    {
      id: 2,
      name: "Marie Dubois",
      rating: 5,
      date: "10 Mai 2025",
      comment:
        "La perruque que j'ai achetée est d'une qualité exceptionnelle. Elle est naturelle et très confortable à porter. Je recommande vivement !",
      image:
        "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20smiling%20middle-aged%20woman%20with%20short%20hair%20and%20natural%20makeup%20on%20neutral%20background%2C%20warm%20lighting%2C%20friendly%20expression%2C%20casual%20elegant%20attire%2C%20high%20quality%20portrait%20photography&width=100&height=100&seq=10&orientation=squarish",
    },
    {
      id: 3,
      name: "Thomas Leroy",
      rating: 4,
      date: "5 Mai 2025",
      comment:
        "Service client très réactif et produits de qualité. Je retire une étoile uniquement pour le délai de livraison un peu long.",
      image:
        "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20smiling%20young%20man%20with%20short%20hair%20and%20neutral%20background%2C%20warm%20lighting%2C%20friendly%20expression%2C%20business%20casual%20attire%2C%20high%20quality%20portrait%20photography&width=100&height=100&seq=11&orientation=squarish",
    },
  ];

  return (
    <section className={`py-16 ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-800"}`}>
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">
          Ce que nos clients disent
        </h2>
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="testimonials-swiper"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div
                className={`rounded-lg overflow-hidden shadow-lg ${darkMode ? "bg-gray-800 text-gray-300" : "bg-white text-gray-800"} p-6 h-full flex flex-col`}
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="object-cover w-12 h-12 mr-4 rounded-full"
                  />
                  <div>
                    <h3 className="font-semibold">{testimonial.name}</h3>
                    <p className="text-sm text-gray-500">{testimonial.date}</p>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <i
                      key={i}
                      className={`fas fa-star ${
                        i < testimonial.rating
                          ? "text-amber-400"
                          : "text-gray-300"
                      } mr-1`}
                    ></i>
                  ))}
                </div>
                <p className="flex-grow text-sm">{testimonial.comment}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="mt-12 text-center">
          <button
            className={`px-6 py-3 ${
              darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"
            } text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200`}
          >
            Voir tous les avis
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
