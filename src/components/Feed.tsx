import React, { useState } from 'react'

interface FeedProps {
  darkMode: boolean;
}
const Feed : React.FC<FeedProps> = ({ darkMode }) => {
  return (
   <section className={`py-16 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
          <div className="container px-4 mx-auto">
            <h2 className="mb-4 text-3xl font-bold text-center">
              Suivez-nous sur Instagram
            </h2>
            <p className="mb-12 text-center">@dmstore_officiel</p>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
              {[...Array(6)].map((_, i) => (
                <a
                  key={i}
                  href="#"
                  className="relative block overflow-hidden cursor-pointer group"
                >
                  <img
                    src={`https://readdy.ai/api/search-image?query=Elegant%20fashion%20and%20beauty%20product%20lifestyle%20photography%20for%20Instagram%2C%20minimalist%20aesthetic%20with%20soft%20lighting%2C%20professional%20composition%20with%20luxury%20items%2C%20high-end%20social%20media%20content%20with%20modern%20styling&width=300&height=300&seq=${20 + i}&orientation=squarish`}
                    alt={`Instagram post ${i + 1}`}
                    className="object-cover w-full h-full aspect-square"
                  />
                  <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 opacity-0 bg-black/50 group-hover:opacity-100">
                    <i className="text-3xl text-white fab fa-instagram"></i>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
  )
}

export default Feed