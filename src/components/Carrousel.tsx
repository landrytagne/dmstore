// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import * as echarts from "echarts";

const Carrousel = () => {
   const [darkMode, setDarkMode] = useState<boolean>(false);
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
              <section className="relative">
  <Swiper
    modules={[Pagination, Autoplay, Navigation]}
    pagination={{ clickable: true }}
    navigation
    autoplay={{
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    }}
    speed={1000}
    loop={true}
    className="w-full"
  >
    {promotionalBanners.map((banner) => (
      <SwiperSlide key={banner.id}>
        <div className="relative h-[500px] w-full overflow-hidden">
          <img
            src={banner.image}
            alt={banner.title}
            className="absolute inset-0 object-cover object-top w-full h-full"
          />
          <div className="absolute inset-0 flex items-center bg-gradient-to-r from-black/70 to-transparent">
            <div className="container px-4 mx-auto text-white md:px-8">
              <div className="max-w-lg">
                <h2 className="mb-4 text-4xl font-bold md:text-5xl">
                  {banner.title}
                </h2>
                <p className="mb-6 text-lg md:text-xl">{banner.subtitle}</p>
                <button
                  className={`px-6 py-3 ${
                    darkMode
                      ? "bg-rose-500 hover:bg-rose-600"
                      : "bg-rose-600 hover:bg-rose-700"
                  } text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200`}
                >
                  {banner.buttonText}
                </button>
              </div>
            </div>
          </div>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</section>

  )
}

export default Carrousel