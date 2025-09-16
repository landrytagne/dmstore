import React from "react";

interface BestsellerProps {
  darkMode: boolean;
}

const Bestseller: React.FC<BestsellerProps> = ({ darkMode }) => {
  const featuredProducts = [
    {
      id: 1,
      name: "Robe Élégante",
      price: "89,99 €",
      image:
        "https://readdy.ai/api/search-image?query=Elegant%20black%20dress%20on%20a%20minimalist%20white%20background%2C%20high%20fashion%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20luxury%20fashion%20item%20displayed%20on%20invisible%20mannequin&width=300&height=400&seq=1&orientation=portrait",
      isNew: true,
      isPopular: true,
      category: "Vêtements",
    },
    {
      id: 2,
      name: "Perruque Naturelle",
      price: "129,99 €",
      image:
        "https://readdy.ai/api/search-image?query=Natural%20looking%20black%20wavy%20wig%20on%20a%20minimalist%20white%20background%2C%20high%20quality%20hair%20product%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20luxury%20beauty%20item%20displayed%20on%20mannequin%20head&width=300&height=400&seq=2&orientation=portrait",
      isNew: false,
      isPopular: true,
      category: "Perruques",
    },
    {
      id: 3,
      name: "Sac à Main Tendance",
      price: "59,99 €",
      image:
        "https://readdy.ai/api/search-image?query=Trendy%20black%20leather%20handbag%20on%20a%20minimalist%20white%20background%2C%20high%20fashion%20accessory%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20luxury%20fashion%20item%20displayed%20elegantly&width=300&height=400&seq=3&orientation=portrait",
      isNew: true,
      isPopular: false,
      category: "Accessoires",
    },
    {
      id: 4,
      name: "Palette de Maquillage",
      price: "45,99 €",
      image:
        "https://readdy.ai/api/search-image?query=Luxury%20makeup%20palette%20with%20various%20eyeshadow%20colors%20on%20a%20minimalist%20white%20background%2C%20high-end%20beauty%20product%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20cosmetic%20item%20displayed%20elegantly&width=300&height=400&seq=4&orientation=portrait",
      isNew: false,
      isPopular: true,
      category: "Beauté",
    },
  ];

  return (
    <section className={`py-16 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className="container px-4 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center">
          Nos Bestsellers
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className={`rounded-lg overflow-hidden shadow-lg ${
                darkMode ? "bg-gray-800" : "bg-white"
              } transition-transform duration-300 hover:scale-105`}
            >
              <div className="relative overflow-hidden h-80">
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover object-top w-full h-full"
                />
                <div className="absolute top-0 left-0 flex p-2 space-x-2">
                  {product.isNew && (
                    <span className="px-2 py-1 text-xs font-bold text-white bg-green-500 rounded">
                      Nouveau
                    </span>
                  )}
                  {product.isPopular && (
                    <span className="px-2 py-1 text-xs font-bold text-white rounded bg-amber-500">
                      Populaire
                    </span>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 right-0 flex justify-between p-2 text-white bg-gradient-to-t from-black/70 to-transparent">
                  <span className="text-sm font-medium">{product.category}</span>
                  <div className="flex space-x-2">
                    <button className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 hover:bg-white/40">
                      <i className="text-white fas fa-heart"></i>
                    </button>
                    <button className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 hover:bg-white/40">
                      <i className="text-white fas fa-shopping-bag"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="mb-1 text-lg font-semibold">{product.name}</h3>
                <p
                  className={`text-lg font-bold ${
                    darkMode ? "text-rose-300" : "text-rose-600"
                  }`}
                >
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button
            className={`px-6 py-3 ${
              darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"
            } text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200`}
          >
            Voir tous les produits
          </button>
        </div>
      </div>
    </section>
  );
};

export default Bestseller;
