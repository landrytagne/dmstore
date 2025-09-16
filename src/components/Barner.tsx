import React from 'react'

interface BarnerProps {
  darkMode: boolean;
}

const Barner : React.FC<BarnerProps> = ({ darkMode }) => {


  return (
     <section
          className={`py-16 ${darkMode ? "bg-gray-800" : "bg-white"} relative overflow-hidden`}
        >
          <div className="container relative z-10 px-4 mx-auto">
            <div className="flex flex-col items-center md:flex-row">
              <div className="mb-8 md:w-1/2 md:mb-0">
                <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                  Offre Spéciale
                </h2>
                <p className="mb-6 text-xl">
                  Profitez de{" "}
                  <span
                    className={`font-bold ${darkMode ? "text-rose-300" : "text-rose-600"}`}
                  >
                    20% de réduction
                  </span>{" "}
                  sur votre première commande avec le code{" "}
                  <span className="font-bold">BIENVENUE20</span>
                </p>
                <div className="flex space-x-4">
                  <button
                    className={`px-6 py-3 ${darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"} text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                  >
                    Acheter maintenant
                  </button>
                  <button
                    className={`px-6 py-3 border ${darkMode ? "border-white hover:bg-gray-700" : "border-rose-600 hover:bg-rose-50"} font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                  >
                    En savoir plus
                  </button>
                </div>
              </div>
              <div className="md:w-1/2">
                <img
                  src="https://readdy.ai/api/search-image?query=Special%20offer%20promotional%20image%20with%20elegant%20fashion%20items%20and%2020%20percent%20discount%20sign%20on%20minimalist%20background%2C%20high-end%20retail%20photography%20with%20stylish%20presentation%2C%20luxury%20promotional%20banner%20with%20soft%20lighting%20and%20modern%20aesthetic&width=600&height=400&seq=19&orientation=landscape"
                  alt="Offre Spéciale"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>
  )
}

export default Barner