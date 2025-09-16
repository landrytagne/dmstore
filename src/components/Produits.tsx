import React from 'react'


interface ProduitProps {
  darkMode: boolean;
}


const Produits : React.FC<ProduitProps> = ({ darkMode }) => {


  return (
    <section className={`py-16 ${darkMode ? "bg-gray-800" : "bg-white"}`}>
          <div className="container px-4 mx-auto">
            <h2 className="mb-12 text-3xl font-bold text-center">
              Nos Catégories
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {/* Vêtements */}
              <div
                className={`rounded-lg overflow-hidden shadow-lg ${darkMode ? "bg-gray-700" : "bg-white"} transition-transform duration-300 hover:transform hover:scale-105`}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=Elegant%20clothing%20collection%20display%20with%20dresses%2C%20shirts%2C%20and%20pants%20on%20minimalist%20white%20background%2C%20high%20fashion%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20luxury%20fashion%20items%20displayed%20on%20invisible%20mannequins&width=600&height=400&seq=15&orientation=landscape"
                    alt="Vêtements"
                    className="object-cover object-top w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold">Vêtements</h3>
                  <p className="mb-4 text-sm">
                    Découvrez notre collection de vêtements tendance pour toutes
                    les occasions.
                  </p>
                  <button
                    className={`px-4 py-2 ${darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"} text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                  >
                    Découvrir
                  </button>
                </div>
              </div>
              {/* Perruques */}
              <div
                className={`rounded-lg overflow-hidden shadow-lg ${darkMode ? "bg-gray-700" : "bg-white"} transition-transform duration-300 hover:transform hover:scale-105`}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=Luxury%20wig%20collection%20display%20with%20various%20styles%20and%20colors%20on%20minimalist%20white%20background%2C%20high%20quality%20hair%20product%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20premium%20wigs%20displayed%20on%20mannequin%20heads&width=600&height=400&seq=16&orientation=landscape"
                    alt="Perruques"
                    className="object-cover object-top w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold">Perruques</h3>
                  <p className="mb-4 text-sm">
                    Des perruques de haute qualité pour un look naturel et
                    élégant.
                  </p>
                  <button
                    className={`px-4 py-2 ${darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"} text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                  >
                    Découvrir
                  </button>
                </div>
              </div>
              {/* Accessoires */}
              <div
                className={`rounded-lg overflow-hidden shadow-lg ${darkMode ? "bg-gray-700" : "bg-white"} transition-transform duration-300 hover:transform hover:scale-105`}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=Elegant%20fashion%20accessories%20collection%20with%20handbags%2C%20jewelry%2C%20and%20scarves%20on%20minimalist%20white%20background%2C%20high-end%20accessory%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20luxury%20items%20displayed%20stylishly&width=600&height=400&seq=17&orientation=landscape"
                    alt="Accessoires"
                    className="object-cover object-top w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold">Accessoires</h3>
                  <p className="mb-4 text-sm">
                    Complétez votre style avec nos accessoires élégants et
                    tendance.
                  </p>
                  <button
                    className={`px-4 py-2 ${darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"} text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                  >
                    Découvrir
                  </button>
                </div>
              </div>
              {/* Beauté */}
              <div
                className={`rounded-lg overflow-hidden shadow-lg ${darkMode ? "bg-gray-700" : "bg-white"} transition-transform duration-300 hover:transform hover:scale-105`}
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src="https://readdy.ai/api/search-image?query=Luxury%20beauty%20products%20collection%20with%20makeup%2C%20skincare%2C%20and%20perfumes%20on%20minimalist%20white%20background%2C%20high-end%20cosmetic%20photography%20with%20soft%20lighting%2C%20professional%20studio%20shot%20with%20clean%20shadows%2C%20premium%20beauty%20items%20displayed%20elegantly&width=600&height=400&seq=18&orientation=landscape"
                    alt="Beauté"
                    className="object-cover object-top w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-3 text-xl font-semibold">Beauté</h3>
                  <p className="mb-4 text-sm">
                    Des produits de beauté haut de gamme pour sublimer votre
                    beauté naturelle.
                  </p>
                  <button
                    className={`px-4 py-2 ${darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"} text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                  >
                    Découvrir
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
  )
}

export default Produits