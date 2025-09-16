import React, { useState } from 'react'
interface NewsletterProps {
  darkMode: boolean;
}

const Newsletter : React.FC<NewsletterProps> = ({ darkMode })=>{
      const [emailNewsletter, setEmailNewsletter] = useState<string>("");
      const handleNewsletterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Newsletter subscription:", emailNewsletter);
        setEmailNewsletter("");
        // Ici vous pourriez ajouter une notification de succès
      };
    
  return (
   <section className={`py-16 ${darkMode ? "bg-gray-800" : "bg-white"}`}>
          <div className="container px-4 mx-auto">
            <div
              className={`rounded-lg shadow-lg p-8 ${darkMode ? "bg-gray-700" : "bg-rose-50"}`}
            >
              <div className="flex flex-col items-center justify-between md:flex-row">
                <div className="mb-6 md:w-1/2 md:mb-0">
                  <h2 className="mb-4 text-3xl font-bold">Restez informé</h2>
                  <p className="mb-4 text-lg">
                    Inscrivez-vous à notre newsletter pour recevoir nos
                    dernières offres et nouveautés.
                  </p>
                  <div className="flex space-x-4">
                    <div className="flex items-center">
                      <i
                        className={`fas fa-check-circle mr-2 ${darkMode ? "text-rose-300" : "text-rose-600"}`}
                      ></i>
                      <span className="text-sm">Offres exclusives</span>
                    </div>
                    <div className="flex items-center">
                      <i
                        className={`fas fa-check-circle mr-2 ${darkMode ? "text-rose-300" : "text-rose-600"}`}
                      ></i>
                      <span className="text-sm">
                        Nouveautés en avant-première
                      </span>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <form
                    onSubmit={handleNewsletterSubmit}
                    className="flex flex-col sm:flex-row"
                  >
                    <input
                      type="email"
                      value={emailNewsletter}
                      onChange={(e) => setEmailNewsletter(e.target.value)}
                      placeholder="Votre adresse email"
                      className={`flex-grow px-4 py-3 rounded-md sm:rounded-r-none border-none focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm ${darkMode ? "bg-gray-600 text-white" : "bg-white text-gray-800"}`}
                      required
                    />
                    <button
                      type="submit"
                      className={`mt-3 sm:mt-0 px-6 py-3 ${darkMode ? "bg-rose-500 hover:bg-rose-600" : "bg-rose-600 hover:bg-rose-700"} text-white font-medium rounded-md sm:rounded-l-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                    >
                      S'abonner
                    </button>
                  </form>
                  <p className="mt-2 text-xs">
                    En vous inscrivant, vous acceptez notre politique de
                    confidentialité.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
  )
}

export default Newsletter