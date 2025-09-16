import React, { useEffect, useState } from "react";
import * as echarts from "echarts";

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  const [emailNewsletter, setEmailNewsletter] = useState<string>("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter subscription:", emailNewsletter);
    setEmailNewsletter("");
  };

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

  return (
    <footer
      className={`${
        darkMode ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"
      } py-12`}
    >
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Section 1 */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">DMStore</h3>
            <p className="mb-4 text-sm">
              Votre destination pour les vêtements tendance, perruques haut de
              gamme, accessoires de mode et produits de beauté.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="cursor-pointer">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="cursor-pointer">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="cursor-pointer">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="cursor-pointer">
                <i className="fab fa-pinterest-p"></i>
              </a>
            </div>
          </div>

          {/* Section 2 */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Liens Rapides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="cursor-pointer hover:underline">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#" className="cursor-pointer hover:underline">
                  Boutique
                </a>
              </li>
              <li>
                <a href="#" className="cursor-pointer hover:underline">
                  À propos
                </a>
              </li>
              <li>
                <a href="#" className="cursor-pointer hover:underline">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="cursor-pointer hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Informations</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="cursor-pointer hover:underline">
                  Conditions d'utilisation
                </a>
              </li>
              <li>
                <a href="#" className="cursor-pointer hover:underline">
                  Politique de confidentialité
                </a>
              </li>
              <li>
                <a href="#" className="cursor-pointer hover:underline">
                  Livraison et retours
                </a>
              </li>
              <li>
                <a href="#" className="cursor-pointer hover:underline">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Section 4 */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Newsletter</h3>
            <p className="mb-4 text-sm">
              Inscrivez-vous pour recevoir nos dernières offres et nouveautés.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex">
              <input
                type="email"
                value={emailNewsletter}
                onChange={(e) => setEmailNewsletter(e.target.value)}
                placeholder="Votre email"
                className={`flex-grow px-3 py-2 text-sm rounded-l-md border-none focus:outline-none focus:ring-2 focus:ring-rose-500 ${
                  darkMode ? "bg-gray-700" : "bg-white"
                }`}
                required
              />
              <button
                type="submit"
                className={`px-4 py-2 ${
                  darkMode
                    ? "bg-rose-500 hover:bg-rose-600"
                    : "bg-rose-600 hover:bg-rose-700"
                } text-white text-sm font-medium rounded-r-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 whitespace-nowrap cursor-pointer`}
              >
                S'abonner
              </button>
            </form>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="flex flex-col items-center justify-between pt-8 mt-12 border-t md:flex-row">
          <p className="mb-4 text-sm md:mb-0">
            &copy; 2025 DMStore. Tous droits réservés.
          </p>
          <div className="flex space-x-4">
            <i className="text-2xl fab fa-cc-visa"></i>
            <i className="text-2xl fab fa-cc-mastercard"></i>
            <i className="text-2xl fab fa-cc-paypal"></i>
            <i className="text-2xl fab fa-cc-apple-pay"></i>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
