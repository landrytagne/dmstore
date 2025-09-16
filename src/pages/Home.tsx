// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from "react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import * as echarts from "echarts";
import Navbar from "../components/Navbar";
import Carrousel from "../components/Carrousel";
import Produits from "../components/Produits";
import Bestseller from "../components/Bestseller";
import Barner from "../components/Barner";
import Nouveaute from "../components/Nouveaute";
import Testimonial from "../components/Testimonial";
import Statistics from "../components/Statistics";
import Newsletter from "../components/Newsletter";
import Feed from "../components/Feed";
import Footer from "../components/Footer";
import Scollbar from "../components/Scollbar";
const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [isShopMenuOpen, setIsShopMenuOpen] = useState<boolean>(false);
  const [emailNewsletter, setEmailNewsletter] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showSearchBar, setShowSearchBar] = useState<boolean>(false);
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  const toggleShopMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsShopMenuOpen(!isShopMenuOpen);
  };
  const toggleSearchBar = () => {
    setShowSearchBar(!showSearchBar);
  };
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter subscription:", emailNewsletter);
    setEmailNewsletter("");
    // Ici vous pourriez ajouter une notification de succès
  };
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search query:", searchQuery);
    // Rediriger vers la page de résultats de recherche
  };
  useEffect(() => {
    const closeShopMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#shop-menu-container")) {
        setIsShopMenuOpen(false);
      }
    };
    document.addEventListener("click", closeShopMenu);
    return () => document.removeEventListener("click", closeShopMenu);
  }, []);
  useEffect(() => {
    // Initialiser le graphique des ventes
    const salesChartElement = document.getElementById("sales-chart");
    if (salesChartElement) {
      const salesChart = echarts.init(salesChartElement);
      const option = {
        animation: false,
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["Vêtements", "Perruques", "Accessoires", "Beauté"],
          textStyle: {
            color: darkMode ? "#e5e7eb" : "#4b5563",
          },
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"],
          axisLine: {
            lineStyle: {
              color: darkMode ? "#6b7280" : "#d1d5db",
            },
          },
          axisLabel: {
            color: darkMode ? "#e5e7eb" : "#4b5563",
          },
        },
        yAxis: {
          type: "value",
          axisLine: {
            lineStyle: {
              color: darkMode ? "#6b7280" : "#d1d5db",
            },
          },
          axisLabel: {
            color: darkMode ? "#e5e7eb" : "#4b5563",
          },
          splitLine: {
            lineStyle: {
              color: darkMode ? "#374151" : "#e5e7eb",
            },
          },
        },
        series: [
          {
            name: "Vêtements",
            type: "line",
            stack: "Total",
            data: [120, 132, 101, 134, 90, 230],
            lineStyle: { color: "#f43f5e" },
          },
          {
            name: "Perruques",
            type: "line",
            stack: "Total",
            data: [220, 182, 191, 234, 290, 330],
            lineStyle: { color: "#8b5cf6" },
          },
          {
            name: "Accessoires",
            type: "line",
            stack: "Total",
            data: [150, 232, 201, 154, 190, 330],
            lineStyle: { color: "#10b981" },
          },
          {
            name: "Beauté",
            type: "line",
            stack: "Total",
            data: [320, 332, 301, 334, 390, 330],
            lineStyle: { color: "#3b82f6" },
          },
        ],
      };
      salesChart.setOption(option);
      // Redimensionner le graphique lorsque la fenêtre change de taille
      window.addEventListener("resize", () => {
        salesChart.resize();
      });
      return () => {
        salesChart.dispose();
        window.removeEventListener("resize", () => {
          salesChart.resize();
        });
      };
    }
  }, [darkMode]);
  // Produits phares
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
  // Nouveaux produits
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
  // Témoignages clients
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
  // Bannières promotionnelles
  const promotionalBanners = [
    {
      id: 1,
      title: "Nouvelle Collection Été",
      subtitle: "Découvrez nos nouveautés fraîches et colorées",
      buttonText: "Acheter maintenant",
      image:
        "https://readdy.ai/api/search-image?query=Elegant%20summer%20fashion%20collection%20display%20with%20colorful%20dresses%20and%20accessories%20against%20a%20soft%20gradient%20background%2C%20professional%20fashion%20photography%20with%20models%20posing%20stylishly%2C%20high-end%20retail%20promotional%20banner%20with%20soft%20lighting%20and%20modern%20aesthetic&width=1200&height=500&seq=12&orientation=landscape",
    },
    {
      id: 2,
      title: "Perruques Premium",
      subtitle: "Qualité exceptionnelle, look naturel garanti",
      buttonText: "Voir la collection",
      image:
        "https://readdy.ai/api/search-image?query=Luxury%20wig%20collection%20display%20with%20various%20styles%20and%20colors%20against%20a%20soft%20gradient%20background%2C%20professional%20beauty%20photography%20with%20elegant%20presentation%2C%20high-end%20hair%20products%20promotional%20banner%20with%20soft%20lighting%20and%20modern%20aesthetic&width=1200&height=500&seq=13&orientation=landscape",
    },
    {
      id: 3,
      title: "Soldes Jusqu'à -50%",
      subtitle: "Sur une sélection d'articles pour une durée limitée",
      buttonText: "Profiter des offres",
      image:
        "https://readdy.ai/api/search-image?query=Elegant%20sale%20announcement%20with%20fashion%20items%20and%20accessories%20against%20a%20soft%20gradient%20background%20with%2050%20percent%20off%20signs%2C%20professional%20retail%20photography%20with%20stylish%20presentation%2C%20high-end%20promotional%20banner%20with%20soft%20lighting%20and%20modern%20aesthetic&width=1200&height=500&seq=14&orientation=landscape",
    },
  ];
  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-gray-900 text-white" : "bg-cream-50 text-gray-800"
      }`}
    >
      {/* Header */}
      <Navbar
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        isShopMenuOpen={isShopMenuOpen}
        toggleShopMenu={toggleShopMenu}
        showSearchBar={showSearchBar}
        toggleSearchBar={toggleSearchBar}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        handleSearchSubmit={handleSearchSubmit}
      />
      <Carrousel />

      {/* Main Content */}
      <main className="min-h-[calc(100vh-200px)]">
        {/* Hero Section with Carousel */}

        {/* Categories Section */}
        <Produits darkMode={darkMode} />
        {/* Featured Products */}
        <Bestseller darkMode={darkMode} />
        {/* Promotion Banner */}
        <Barner darkMode={darkMode} />
        {/* New Products */}
        <Nouveaute darkMode={darkMode} />

        {/* Sales Statistics */}
        <Statistics darkMode={darkMode} />
        {/* Testimonials */}
        <Testimonial darkMode={darkMode} />
        {/* Newsletter */}
        <Newsletter darkMode={darkMode} />
        {/* Instagram Feed */}
        <Feed darkMode={darkMode} />
      </main>
      {/* Footer */}
      <Footer darkMode={darkMode} />
      {/* Back to top button */}
      <Scollbar darkMode={darkMode}/>
    </div>
  );
};
export default App;
