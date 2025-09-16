// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState } from "react";
const Boutique: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("tous");
  const [sortBy, setSortBy] = useState("popularite");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedLengths, setSelectedLengths] = useState<string[]>([]);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const categories = [
    { id: "tous", name: "Tous les produits", count: 156 },
    { id: "lace-front", name: "Perruques Lace Front", count: 48 },
    { id: "synthetiques", name: "Perruques Synthétiques", count: 72 },
    { id: "accessoires", name: "Accessoires", count: 36 },
  ];
  const sortOptions = [
    { id: "popularite", name: "Popularité" },
    { id: "prix-croissant", name: "Prix croissant" },
    { id: "prix-decroissant", name: "Prix décroissant" },
    { id: "nouveautes", name: "Nouveautés" },
  ];
  const colors = [
    { id: "noir", name: "Noir", hex: "#000000" },
    { id: "brun", name: "Brun", hex: "#8B4513" },
    { id: "chatain", name: "Châtain", hex: "#D2691E" },
    { id: "blond", name: "Blond", hex: "#F0E68C" },
    { id: "roux", name: "Roux", hex: "#CD853F" },
    { id: "gris", name: "Gris", hex: "#808080" },
  ];
  const lengths = [
    { id: "court", name: "Court (jusqu'aux épaules)" },
    { id: "moyen", name: "Moyen (jusqu'à la poitrine)" },
    { id: "long", name: "Long (jusqu'au dos)" },
  ];
  const styles = [
    { id: "naturel", name: "Naturel" },
    { id: "glamour", name: "Glamour" },
    { id: "boucle", name: "Bouclé" },
    { id: "lisse", name: "Lisse" },
    { id: "ondule", name: "Ondulé" },
  ];
  const products = [
    {
      id: 1,
      name: "Perruque Lace Front Naturelle Noire",
      price: 189,
      originalPrice: 249,
      image:
        "https://readdy.ai/api/search-image?query=premium%20black%20lace%20front%20wig%20on%20elegant%20mannequin%20head%20with%20natural%20hairline%20in%20professional%20studio%20lighting%20against%20clean%20white%20background&width=300&height=400&seq=prod1&orientation=portrait",
      category: "lace-front",
      isNew: true,
      rating: 4.8,
      reviews: 124,
    },
    {
      id: 2,
      name: "Perruque Synthétique Blonde Ondulée",
      price: 89,
      originalPrice: null,
      image:
        "https://readdy.ai/api/search-image?query=blonde%20wavy%20synthetic%20wig%20with%20beautiful%20curls%20displayed%20on%20mannequin%20head%20in%20luxury%20salon%20setting%20with%20soft%20lighting%20and%20neutral%20background&width=300&height=400&seq=prod2&orientation=portrait",
      category: "synthetiques",
      isNew: false,
      rating: 4.5,
      reviews: 89,
    },
    {
      id: 3,
      name: "Kit Accessoires Premium Complet",
      price: 45,
      originalPrice: null,
      image:
        "https://readdy.ai/api/search-image?query=complete%20hair%20accessories%20kit%20with%20clips%20bands%20brushes%20and%20styling%20tools%20elegantly%20arranged%20in%20luxury%20box%20with%20professional%20lighting&width=300&height=400&seq=prod3&orientation=portrait",
      category: "accessoires",
      isNew: false,
      rating: 4.7,
      reviews: 156,
    },
    {
      id: 4,
      name: "Perruque Lace Front Châtain Longue",
      price: 219,
      originalPrice: null,
      image:
        "https://readdy.ai/api/search-image?query=long%20brown%20lace%20front%20wig%20with%20natural%20texture%20on%20professional%20mannequin%20in%20modern%20beauty%20salon%20with%20elegant%20lighting%20and%20clean%20background&width=300&height=400&seq=prod4&orientation=portrait",
      category: "lace-front",
      isNew: true,
      rating: 4.9,
      reviews: 67,
    },
    {
      id: 5,
      name: "Perruque Synthétique Courte Noire",
      price: 69,
      originalPrice: 89,
      image:
        "https://readdy.ai/api/search-image?query=short%20black%20synthetic%20wig%20with%20modern%20bob%20cut%20on%20stylish%20mannequin%20head%20in%20professional%20studio%20with%20soft%20lighting%20and%20minimal%20background&width=300&height=400&seq=prod5&orientation=portrait",
      category: "synthetiques",
      isNew: false,
      rating: 4.3,
      reviews: 203,
    },
    {
      id: 6,
      name: "Bandeau Satin Premium Rose",
      price: 25,
      originalPrice: null,
      image:
        "https://readdy.ai/api/search-image?query=luxury%20pink%20satin%20headband%20displayed%20elegantly%20on%20velvet%20cushion%20in%20boutique%20setting%20with%20soft%20romantic%20lighting%20and%20clean%20background&width=300&height=400&seq=prod6&orientation=portrait",
      category: "accessoires",
      isNew: true,
      rating: 4.6,
      reviews: 78,
    },
    {
      id: 7,
      name: "Perruque Lace Front Rousse Bouclée",
      price: 199,
      originalPrice: null,
      image:
        "https://readdy.ai/api/search-image?query=curly%20red%20lace%20front%20wig%20with%20vibrant%20copper%20tones%20on%20elegant%20mannequin%20in%20luxury%20salon%20with%20professional%20lighting%20and%20neutral%20backdrop&width=300&height=400&seq=prod7&orientation=portrait",
      category: "lace-front",
      isNew: false,
      rating: 4.7,
      reviews: 92,
    },
    {
      id: 8,
      name: "Perruque Synthétique Grise Élégante",
      price: 95,
      originalPrice: null,
      image:
        "https://readdy.ai/api/search-image?query=elegant%20silver%20gray%20synthetic%20wig%20with%20sophisticated%20styling%20on%20mannequin%20head%20in%20modern%20beauty%20studio%20with%20clean%20lighting%20and%20minimal%20background&width=300&height=400&seq=prod8&orientation=portrait",
      category: "synthetiques",
      isNew: false,
      rating: 4.4,
      reviews: 134,
    },
    {
      id: 9,
      name: "Brosse Démêlante Professionnelle",
      price: 35,
      originalPrice: null,
      image:
        "https://readdy.ai/api/search-image?query=professional%20detangling%20brush%20with%20ergonomic%20handle%20displayed%20on%20marble%20surface%20in%20luxury%20salon%20setting%20with%20elegant%20lighting%20and%20clean%20background&width=300&height=400&seq=prod9&orientation=portrait",
      category: "accessoires",
      isNew: false,
      rating: 4.8,
      reviews: 245,
    },
  ];
  const toggleColorFilter = (colorId: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorId)
        ? prev.filter((id) => id !== colorId)
        : [...prev, colorId]
    );
  };
  const toggleLengthFilter = (lengthId: string) => {
    setSelectedLengths((prev) =>
      prev.includes(lengthId)
        ? prev.filter((id) => id !== lengthId)
        : [...prev, lengthId]
    );
  };
  const toggleStyleFilter = (styleId: string) => {
    setSelectedStyles((prev) =>
      prev.includes(styleId)
        ? prev.filter((id) => id !== styleId)
        : [...prev, styleId]
    );
  };
  const clearAllFilters = () => {
    setSelectedColors([]);
    setSelectedLengths([]);
    setSelectedStyles([]);
    setPriceRange([0, 500]);
    setSearchQuery("");
    setSelectedCategory("tous");
  };
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full bg-white border-b shadow-sm">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">DMStore</h1>
            </div>
            <nav className="hidden space-x-8 md:flex">
              <a
                href="https://readdy.ai/home/cdae3acd-4333-43f8-bb03-3f1875f9104e/52706e55-0234-4138-9b83-5a8f883b19e6"
                data-readdy="true"
                className="text-gray-500 cursor-pointer hover:text-gray-900"
              >
                Accueil
              </a>
              <a href="#" className="font-medium text-pink-600 cursor-pointer">
                Produits
              </a>
              <a
                href="#"
                className="text-gray-500 cursor-pointer hover:text-gray-900"
              >
                Blog
              </a>
              <a
                href="#"
                className="text-gray-500 cursor-pointer hover:text-gray-900"
              >
                À propos
              </a>
              <a
                href="https://readdy.ai/home/cdae3acd-4333-43f8-bb03-3f1875f9104e/30f3569e-03b3-4e67-a2ec-ba328cc90100"
                data-readdy="true"
                className="text-gray-500 cursor-pointer hover:text-gray-900"
              >
                Contact
              </a>
            </nav>
            <div className="flex items-center space-x-4">
              <i className="text-gray-400 cursor-pointer fas fa-search"></i>
              <div className="relative">
                <i className="text-gray-400 cursor-pointer fas fa-shopping-bag"></i>
                <span className="absolute flex items-center justify-center w-5 h-5 text-xs text-white bg-pink-600 rounded-full -top-2 -right-2">
                  3
                </span>
              </div>
              <i className="text-gray-400 cursor-pointer fas fa-user"></i>
            </div>
          </div>
        </div>
      </header>
      {/* Page Header */}
      <div className="pt-20 pb-8 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="mb-4 text-4xl font-bold text-gray-900">
              Catalogue Produits
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-gray-600">
              Découvrez notre collection exclusive de perruques et accessoires
              de qualité premium
            </p>
          </div>
        </div>
      </div>
      {/* Search and Filters */}
      <div className="sticky z-40 bg-white border-b top-16">
        <div className="px-4 py-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <i className="text-sm text-gray-400 fas fa-search"></i>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un produit..."
              className="block w-full py-3 pl-10 pr-4 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
          </div>
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap !rounded-button ${
                  selectedCategory === category.id
                    ? "bg-pink-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
          {/* Sort and Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Trier par:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap !rounded-button ${
                  showFilters
                    ? "bg-pink-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <i className="fas fa-filter"></i>
                Filtres avancés
              </button>
            </div>
            <div className="text-sm text-gray-600">
              {products.length} produits trouvés
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex gap-8">
          {/* Advanced Filters Sidebar */}
          {showFilters && (
            <div className="flex-shrink-0 w-80">
              <div className="sticky p-6 bg-white border rounded-lg top-32">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Filtres avancés
                  </h3>
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-pink-600 cursor-pointer hover:text-pink-700"
                  >
                    Tout effacer
                  </button>
                </div>
                {/* Color Filter */}
                <div className="mb-6">
                  <h4 className="mb-3 font-medium text-gray-900">Couleur</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {colors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => toggleColorFilter(color.id)}
                        className={`flex items-center gap-2 p-2 rounded-lg text-xs transition-colors cursor-pointer whitespace-nowrap !rounded-button ${
                          selectedColors.includes(color.id)
                            ? "bg-pink-50 border-2 border-pink-600"
                            : "bg-gray-50 border border-gray-200 hover:bg-gray-100"
                        }`}
                      >
                        <div
                          className="w-4 h-4 border border-gray-300 rounded-full"
                          style={{ backgroundColor: color.hex }}
                        ></div>
                        <span className="text-gray-700">{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
                {/* Length Filter */}
                <div className="mb-6">
                  <h4 className="mb-3 font-medium text-gray-900">Longueur</h4>
                  <div className="space-y-2">
                    {lengths.map((length) => (
                      <label
                        key={length.id}
                        className="flex items-center cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedLengths.includes(length.id)}
                          onChange={() => toggleLengthFilter(length.id)}
                          className="text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">
                          {length.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                {/* Style Filter */}
                <div className="mb-6">
                  <h4 className="mb-3 font-medium text-gray-900">Style</h4>
                  <div className="space-y-2">
                    {styles.map((style) => (
                      <label
                        key={style.id}
                        className="flex items-center cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedStyles.includes(style.id)}
                          onChange={() => toggleStyleFilter(style.id)}
                          className="text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">
                          {style.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="mb-3 font-medium text-gray-900">
                    Fourchette de prix
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) =>
                          setPriceRange([
                            parseInt(e.target.value) || 0,
                            priceRange[1],
                          ])
                        }
                        className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        min="0"
                      />
                      <span className="text-gray-500">à</span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) =>
                          setPriceRange([
                            priceRange[0],
                            parseInt(e.target.value) || 500,
                          ])
                        }
                        className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        min="0"
                      />
                      <span className="text-gray-500">€</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], parseInt(e.target.value)])
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* Products Grid */}
          <div className="flex-1">
            <div className="relative">
              {isLoading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-white bg-opacity-75">
                  <div className="w-12 h-12 border-4 border-pink-600 rounded-full animate-spin border-t-transparent"></div>
                </div>
              )}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="overflow-hidden transition-shadow bg-white border rounded-lg hover:shadow-lg group"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="object-cover object-top w-full transition-transform duration-300 h-80 group-hover:scale-105"
                      />
                      {product.isNew && (
                        <span className="absolute px-2 py-1 text-xs font-medium text-white bg-pink-600 rounded-full top-3 left-3">
                          Nouveau
                        </span>
                      )}
                      {product.originalPrice && (
                        <span className="absolute px-2 py-1 text-xs font-medium text-white bg-red-600 rounded-full top-3 right-3">
                          Promo
                        </span>
                      )}
                      <div className="absolute inset-0 flex items-center justify-center transition-opacity bg-black bg-opacity-0 group-hover:bg-opacity-20">
                        <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer whitespace-nowrap !rounded-button">
                          Aperçu rapide
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="mb-2 font-medium text-gray-900 line-clamp-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <i
                              key={i}
                              className={`fas fa-star text-xs ${
                                i < Math.floor(product.rating)
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            ></i>
                          ))}
                        </div>
                        <span className="ml-2 text-xs text-gray-500">
                          ({product.reviews})
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold text-gray-900">
                            {product.price}€
                          </span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">
                              {product.originalPrice}€
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button className="flex-1 bg-pink-600 text-white py-2 px-4 rounded-lg hover:bg-pink-700 transition-colors cursor-pointer whitespace-nowrap !rounded-button">
                          Voir détails
                        </button>
                        <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap !rounded-button">
                          <i className="text-gray-400 fas fa-heart"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={async () => {
                    if (currentPage > 1) {
                      setIsLoading(true);
                      // Simulate API call delay
                      await new Promise((resolve) => setTimeout(resolve, 500));
                      setCurrentPage((prev) => prev - 1);
                      setIsLoading(false);
                      // Scroll to top of products
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  disabled={currentPage === 1}
                  className={`p-2 border border-gray-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap !rounded-button ${
                    currentPage === 1
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <i className="text-gray-400 fas fa-chevron-left"></i>
                </button>
                {[1, 2, 3, 4, 5].map((page) => (
                  <button
                    key={page}
                    onClick={async () => {
                      if (page !== currentPage) {
                        setIsLoading(true);
                        // Simulate API call delay
                        await new Promise((resolve) =>
                          setTimeout(resolve, 500)
                        );
                        setCurrentPage(page);
                        setIsLoading(false);
                        // Scroll to top of products
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className={`px-4 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap !rounded-button ${
                      page === currentPage
                        ? "bg-pink-600 text-white"
                        : "border border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={async () => {
                    if (currentPage < 5) {
                      setIsLoading(true);
                      // Simulate API call delay
                      await new Promise((resolve) => setTimeout(resolve, 500));
                      setCurrentPage((prev) => prev + 1);
                      setIsLoading(false);
                      // Scroll to top of products
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                  disabled={currentPage === 5}
                  className={`p-2 border border-gray-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap !rounded-button ${
                    currentPage === 5
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <i className="text-gray-400 fas fa-chevron-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* Newsletter Section */}
        <section className="py-16 bg-gradient-to-r from-pink-500 to-purple-600">
          <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
            <h2 className="mb-4 text-3xl font-bold text-white">
              Restez informée des nouveautés
            </h2>
            <p className="max-w-2xl mx-auto mb-8 text-xl text-pink-100">
              Inscrivez-vous à notre newsletter et recevez en avant-première nos
              dernières collections et offres exclusives.
            </p>
            <div className="flex flex-col justify-center max-w-md gap-4 mx-auto sm:flex-row">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 text-sm border-none rounded-lg focus:ring-2 focus:ring-white focus:ring-opacity-50"
              />
              <button className="bg-white text-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap !rounded-button">
                S'inscrire
              </button>
            </div>
          </div>
        </section>
        {/* Footer */}
        <footer className="py-12 text-white bg-gray-900">
          <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
              <div>
                <h3 className="mb-4 text-lg font-semibold">DMStore</h3>
                <p className="mb-4 text-sm text-gray-400">
                  Votre destination beauté pour les perruques et accessoires de
                  qualité premium depuis 2014.
                </p>
                <div className="flex space-x-4">
                  <i className="text-gray-400 cursor-pointer fab fa-facebook hover:text-white"></i>
                  <i className="text-gray-400 cursor-pointer fab fa-instagram hover:text-white"></i>
                  <i className="text-gray-400 cursor-pointer fab fa-twitter hover:text-white"></i>
                  <i className="text-gray-400 cursor-pointer fab fa-youtube hover:text-white"></i>
                </div>
              </div>
              <div>
                <h4 className="mb-4 font-medium">Navigation</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Accueil
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Produits
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Blog
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      À propos
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 font-medium">Produits</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Perruques Lace Front
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Perruques Synthétiques
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Accessoires
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Soins Capillaires
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="mb-4 font-medium">Service Client</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Contact
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Livraison
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      Retours
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-white">
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="pt-8 mt-8 text-sm text-center text-gray-400 border-t border-gray-800">
              <p>
                &copy; 2025 DMStore. Tous droits réservés. | Mentions légales |
                Politique de confidentialité
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
export default Boutique;
