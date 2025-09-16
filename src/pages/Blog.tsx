// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState } from "react";
const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 3;
  const categories = [
    {
      id: "all",
      name: "Tous les articles",
      color: "bg-gray-100 text-gray-800",
    },
    {
      id: "tendances",
      name: "Tendances Mode",
      color: "bg-pink-100 text-pink-800",
    },
    {
      id: "beaute",
      name: "Conseils Beauté",
      color: "bg-purple-100 text-purple-800",
    },
    {
      id: "tutoriels",
      name: "Tutoriels Perruques",
      color: "bg-blue-100 text-blue-800",
    },
    {
      id: "actualites",
      name: "Actualités Marque",
      color: "bg-green-100 text-green-800",
    },
  ];
  const articles = [
    {
      id: 1,
      title: "Les tendances capillaires automne-hiver 2025",
      excerpt:
        "Découvrez les dernières tendances en matière de coiffures et de perruques pour la saison automne-hiver. Des coupes courtes audacieuses aux longueurs romantiques...",
      category: "tendances",
      date: "15 janvier 2025",
      readTime: "5 min",
      image:
        "https://readdy.ai/api/search-image?query=elegant%20woman%20with%20trendy%20autumn%20winter%20hairstyle%20wearing%20fashionable%20wig%20in%20modern%20salon%20setting%20with%20soft%20lighting%20and%20neutral%20background&width=400&height=250&seq=blog1&orientation=landscape",
    },
    {
      id: 2,
      title: "Comment entretenir votre perruque synthétique",
      excerpt:
        "Guide complet pour prolonger la durée de vie de votre perruque synthétique. Techniques de lavage, séchage et stockage pour maintenir sa beauté naturelle...",
      category: "tutoriels",
      date: "12 janvier 2025",
      readTime: "8 min",
      image:
        "https://readdy.ai/api/search-image?query=professional%20wig%20care%20tutorial%20setup%20with%20synthetic%20wig%20on%20mannequin%20head%20surrounded%20by%20hair%20care%20products%20and%20tools%20on%20clean%20white%20background&width=400&height=250&seq=blog2&orientation=landscape",
    },
    {
      id: 3,
      title: "Routine beauté : sublimer votre teint naturellement",
      excerpt:
        "Les secrets d'une routine beauté efficace pour un teint éclatant. Produits essentiels, techniques d'application et conseils de professionnels...",
      category: "beaute",
      date: "10 janvier 2025",
      readTime: "6 min",
      image:
        "https://readdy.ai/api/search-image?query=beautiful%20woman%20applying%20natural%20makeup%20in%20elegant%20bathroom%20mirror%20with%20soft%20morning%20light%20and%20minimalist%20beauty%20products%20arranged%20on%20marble%20counter&width=400&height=250&seq=blog3&orientation=landscape",
    },
    {
      id: 4,
      title: "DMStore lance sa nouvelle collection printemps",
      excerpt:
        "Découvrez en exclusivité notre nouvelle collection de perruques et accessoires pour le printemps 2025. Innovation, qualité et style au rendez-vous...",
      category: "actualites",
      date: "8 janvier 2025",
      readTime: "4 min",
      image:
        "https://readdy.ai/api/search-image?query=modern%20fashion%20collection%20display%20with%20elegant%20wigs%20and%20hair%20accessories%20in%20bright%20spring%20colors%20arranged%20in%20luxury%20boutique%20setting%20with%20natural%20lighting&width=400&height=250&seq=blog4&orientation=landscape",
    },
    {
      id: 5,
      title: "Choisir la bonne couleur de perruque selon votre carnation",
      excerpt:
        "Guide expert pour sélectionner la teinte parfaite qui sublimera votre visage. Analyse des carnations et conseils personnalisés...",
      category: "tutoriels",
      date: "5 janvier 2025",
      readTime: "7 min",
      image:
        "https://readdy.ai/api/search-image?query=color%20matching%20consultation%20with%20different%20wig%20shades%20displayed%20against%20various%20skin%20tones%20in%20professional%20salon%20environment%20with%20natural%20lighting%20and%20clean%20background&width=400&height=250&seq=blog5&orientation=landscape",
    },
    {
      id: 6,
      title: "Les accessoires indispensables pour vos coiffures",
      excerpt:
        "Sélection des meilleurs accessoires pour compléter vos looks. Épingles, bandeaux, bijoux de cheveux et leurs utilisations créatives...",
      category: "tendances",
      date: "3 janvier 2025",
      readTime: "5 min",
      image:
        "https://readdy.ai/api/search-image?query=elegant%20hair%20accessories%20collection%20including%20pins%20clips%20headbands%20and%20jewelry%20arranged%20artistically%20on%20marble%20surface%20with%20soft%20studio%20lighting%20and%20minimalist%20background&width=400&height=250&seq=blog6&orientation=landscape",
    },
  ];
  const popularArticles = [
    { title: "Guide complet des perruques lace front", readTime: "10 min" },
    { title: "Coiffures de soirée avec perruques", readTime: "6 min" },
    { title: "Tendances couleurs 2025", readTime: "4 min" },
    { title: "Entretien quotidien de vos cheveux", readTime: "5 min" },
  ];
  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === "all" || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = filteredArticles.slice(
    indexOfFirstArticle,
    indexOfLastArticle
  );
  const handlePageChange = (pageNumber: number) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };
  const getCategoryStyle = (categoryId: string) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.color : "bg-gray-100 text-gray-800";
  };
  const getCategoryName = (categoryId: string) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : "";
  };
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">DMStore</h1>
            </div>
            <nav className="hidden space-x-8 md:flex">
              <a
                href="https://readdy.ai/home/cdae3acd-4333-43f8-bb03-3f1875f9104e/842b1c2e-8887-4e96-a1cf-8c722314d119"
                data-readdy="true"
                className="text-gray-500 cursor-pointer hover:text-gray-900"
              >
                Accueil
              </a>
              <a
                href="#"
                className="text-gray-500 cursor-pointer hover:text-gray-900"
              >
                Produits
              </a>
              <a href="#" className="font-medium text-pink-600 cursor-pointer">
                Blog
              </a>
              <a
                href="https://readdy.ai/home/cdae3acd-4333-43f8-bb03-3f1875f9104e/52706e55-0234-4138-9b83-5a8f883b19e6"
                data-readdy="true"
                className="text-gray-500 cursor-pointer hover:text-gray-900"
              >
                À propos
              </a>
              <a
                href="#"
                className="text-gray-500 cursor-pointer hover:text-gray-900"
              >
                Contact
              </a>
            </nav>
            <div className="flex items-center space-x-4">
              <i className="text-gray-400 cursor-pointer fas fa-search"></i>
              <i className="text-gray-400 cursor-pointer fas fa-shopping-bag"></i>
              <i className="text-gray-400 cursor-pointer fas fa-user"></i>
            </div>
          </div>
        </div>
      </header>
      {/* Hero Banner */}
      <div className="py-16 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            Blog DMStore
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Découvrez nos conseils d'experts, les dernières tendances mode et
            beauté, ainsi que nos tutoriels pour sublimer votre style avec nos
            perruques et accessoires.
          </p>
        </div>
      </div>
      {/* Main Content */}
      <div className="px-4 py-12 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Articles Section */}
          <div className="lg:w-2/3">
            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap !rounded-button ${
                    selectedCategory === category.id
                      ? "bg-pink-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
            {/* Articles Grid */}
            <div className="space-y-8">
              {currentArticles.map((article) => (
                <article
                  key={article.id}
                  className="overflow-hidden transition-shadow bg-white rounded-lg shadow-sm cursor-pointer hover:shadow-md"
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="object-cover object-top w-full h-48 md:h-full"
                      />
                    </div>
                    <div className="p-6 md:w-2/3">
                      <div className="flex items-center mb-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryStyle(
                            article.category
                          )}`}
                        >
                          {getCategoryName(article.category)}
                        </span>
                        <span className="ml-4 text-sm text-gray-500">
                          {article.date}
                        </span>
                        <span className="ml-2 text-sm text-gray-500">
                          • {article.readTime}
                        </span>
                      </div>
                      <h2 className="mb-3 text-xl font-bold text-gray-900 transition-colors hover:text-pink-600">
                        {article.title}
                      </h2>
                      <p className="mb-4 text-gray-600 line-clamp-3">
                        {article.excerpt}
                      </p>
                      <button className="text-pink-600 font-medium hover:text-pink-700 transition-colors cursor-pointer whitespace-nowrap !rounded-button">
                        Lire la suite{" "}
                        <i className="ml-1 fas fa-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <nav className="flex items-center space-x-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-3 py-2 rounded-md ${
                    currentPage === 1
                      ? "text-gray-300 cursor-not-allowed"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
                  } whitespace-nowrap !rounded-button`}
                >
                  <i className="fas fa-chevron-left"></i>
                </button>
                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index + 1}
                    onClick={() => handlePageChange(index + 1)}
                    className={`px-3 py-2 rounded-md ${
                      currentPage === index + 1
                        ? "bg-pink-600 text-white"
                        : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                    } cursor-pointer whitespace-nowrap !rounded-button`}
                  >
                    {index + 1}
                  </button>
                ))}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-3 py-2 rounded-md ${
                    currentPage === totalPages
                      ? "text-gray-300 cursor-not-allowed"
                      : "text-gray-500 hover:text-gray-700 hover:bg-gray-100 cursor-pointer"
                  } whitespace-nowrap !rounded-button`}
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
              </nav>
            </div>
          </div>
          {/* Sidebar */}
          <div className="lg:w-1/3">
            <div className="space-y-8">
              {/* Search Bar */}
              <div className="p-6 bg-white rounded-lg shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Rechercher
                </h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Rechercher des articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full py-3 pl-10 pr-4 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  />
                  <i className="absolute text-sm text-gray-400 transform -translate-y-1/2 fas fa-search left-3 top-1/2"></i>
                </div>
              </div>
              {/* Popular Articles */}
              <div className="p-6 bg-white rounded-lg shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Articles Populaires
                </h3>
                <div className="space-y-4">
                  {popularArticles.map((article, index) => (
                    <div
                      key={index}
                      className="flex items-start p-2 space-x-3 transition-colors rounded-md cursor-pointer hover:bg-gray-50"
                    >
                      <div className="flex-shrink-0 w-16 h-12 overflow-hidden bg-gray-200 rounded-md">
                        <img
                          src={`https://readdy.ai/api/search-image?query=beauty%20and%20fashion%20blog%20article%20thumbnail%20with%20elegant%20styling%20and%20soft%20lighting%20on%20clean%20background&width=64&height=48&seq=popular${index}&orientation=landscape`}
                          alt=""
                          className="object-cover object-top w-full h-full"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1 text-sm font-medium text-gray-900">
                          {article.title}
                        </h4>
                        <p className="text-xs text-gray-500">
                          {article.readTime}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Category Filters */}
              <div className="p-6 bg-white rounded-lg shadow-sm">
                <h3 className="mb-4 text-lg font-semibold text-gray-900">
                  Catégories
                </h3>
                <div className="space-y-2">
                  {categories.slice(1).map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors cursor-pointer whitespace-nowrap !rounded-button ${
                        selectedCategory === category.id
                          ? "bg-pink-50 text-pink-700"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <i className="mr-2 fas fa-tag"></i>
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
              {/* Newsletter */}
              <div className="p-6 text-white rounded-lg bg-gradient-to-br from-pink-500 to-purple-600">
                <h3 className="mb-2 text-lg font-semibold">Newsletter</h3>
                <p className="mb-4 text-sm text-pink-100">
                  Recevez nos derniers articles et conseils beauté directement
                  dans votre boîte mail.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Votre adresse email"
                    className="w-full px-3 py-2 text-sm text-gray-900 border-none rounded-md focus:ring-2 focus:ring-white"
                  />
                  <button className="w-full bg-white text-pink-600 py-2 rounded-md font-medium hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap !rounded-button">
                    S'abonner
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="py-12 text-white bg-gray-900">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div>
              <h3 className="mb-4 text-lg font-semibold">DMStore</h3>
              <p className="text-sm text-gray-400">
                Votre destination beauté pour les perruques et accessoires de
                qualité premium.
              </p>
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
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-medium">Catégories</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="cursor-pointer hover:text-white">
                    Tendances Mode
                  </a>
                </li>
                <li>
                  <a href="#" className="cursor-pointer hover:text-white">
                    Conseils Beauté
                  </a>
                </li>
                <li>
                  <a href="#" className="cursor-pointer hover:text-white">
                    Tutoriels
                  </a>
                </li>
                <li>
                  <a href="#" className="cursor-pointer hover:text-white">
                    Actualités
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-medium">Suivez-nous</h4>
              <div className="flex space-x-4">
                <i className="text-gray-400 cursor-pointer fab fa-facebook hover:text-white"></i>
                <i className="text-gray-400 cursor-pointer fab fa-instagram hover:text-white"></i>
                <i className="text-gray-400 cursor-pointer fab fa-twitter hover:text-white"></i>
                <i className="text-gray-400 cursor-pointer fab fa-youtube hover:text-white"></i>
              </div>
            </div>
          </div>
          <div className="pt-8 mt-8 text-sm text-center text-gray-400 border-t border-gray-800">
            <p>&copy; 2025 DMStore. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Blog;
