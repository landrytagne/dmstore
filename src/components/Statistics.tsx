import React, { useEffect } from 'react';
import * as echarts from 'echarts';

interface StatisticsProps {
  darkMode: boolean;
}

const Statistics: React.FC<StatisticsProps> = ({ darkMode }) => {
  useEffect(() => {
    // Sélectionner l'élément du graphique
    const chartElement = document.getElementById('sales-chart');
    if (!chartElement) return;

    const salesChart = echarts.init(chartElement);

    const option = {
      animation: true,
      tooltip: { trigger: 'axis' },
      legend: {
        data: ['Vêtements', 'Perruques', 'Accessoires', 'Beauté'],
        textStyle: { color: darkMode ? '#e5e7eb' : '#4b5563' },
      },
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
        axisLine: { lineStyle: { color: darkMode ? '#9ca3af' : '#d1d5db' } },
        axisLabel: { color: darkMode ? '#f9fafb' : '#374151' },
      },
      yAxis: {
        type: 'value',
        axisLine: { lineStyle: { color: darkMode ? '#9ca3af' : '#d1d5db' } },
        axisLabel: { color: darkMode ? '#f9fafb' : '#374151' },
        splitLine: { lineStyle: { color: darkMode ? '#374151' : '#e5e7eb' } },
      },
      series: [
        {
          name: 'Vêtements',
          type: 'line',
          stack: 'Total',
          data: [120, 132, 101, 134, 90, 230],
          lineStyle: { color: '#f43f5e' },
        },
        {
          name: 'Perruques',
          type: 'line',
          stack: 'Total',
          data: [220, 182, 191, 234, 290, 330],
          lineStyle: { color: '#8b5cf6' },
        },
        {
          name: 'Accessoires',
          type: 'line',
          stack: 'Total',
          data: [150, 232, 201, 154, 190, 330],
          lineStyle: { color: '#10b981' },
        },
        {
          name: 'Beauté',
          type: 'line',
          stack: 'Total',
          data: [320, 332, 301, 334, 390, 330],
          lineStyle: { color: '#3b82f6' },
        },
      ],
    };

    salesChart.setOption(option);

    const handleResize = () => salesChart.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      salesChart.dispose();
    };
  }, [darkMode]);

  return (
    <section className={`py-16 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-800'}`}>
      <div className="container px-4 mx-auto">
        <div className="flex flex-col items-center justify-between md:flex-row">
          {/* Statistiques textuelles */}
          <div className="mb-8 md:w-1/3 md:mb-0">
            <h2 className="mb-6 text-3xl font-bold">Nos Chiffres</h2>
            <div className="space-y-6">
              <div className="flex items-center">
                <div
                  className={`w-12 h-12 rounded-full ${
                    darkMode ? 'bg-rose-400' : 'bg-rose-100'
                  } flex items-center justify-center mr-4`}
                >
                  <i
                    className={`fas fa-users text-xl ${
                      darkMode ? 'text-rose-800' : 'text-rose-600'
                    }`}
                  ></i>
                </div>
                <div>
                  <p className="text-2xl font-bold">10,000+</p>
                  <p className="text-sm">Clients satisfaits</p>
                </div>
              </div>
              <div className="flex items-center">
                <div
                  className={`w-12 h-12 rounded-full ${
                    darkMode ? 'bg-rose-400' : 'bg-rose-100'
                  } flex items-center justify-center mr-4`}
                >
                  <i
                    className={`fas fa-shopping-bag text-xl ${
                      darkMode ? 'text-rose-800' : 'text-rose-600'
                    }`}
                  ></i>
                </div>
                <div>
                  <p className="text-2xl font-bold">5,000+</p>
                  <p className="text-sm">Produits vendus</p>
                </div>
              </div>
              <div className="flex items-center">
                <div
                  className={`w-12 h-12 rounded-full ${
                    darkMode ? 'bg-rose-400' : 'bg-rose-100'
                  } flex items-center justify-center mr-4`}
                >
                  <i
                    className={`fas fa-star text-xl ${
                      darkMode ? 'text-rose-800' : 'text-rose-600'
                    }`}
                  ></i>
                </div>
                <div>
                  <p className="text-2xl font-bold">4.8/5</p>
                  <p className="text-sm">Note moyenne</p>
                </div>
              </div>
            </div>
          </div>

          {/* Graphique */}
          <div className="md:w-2/3">
            <div
              className={`rounded-lg shadow-lg p-6 ${
                darkMode ? 'bg-gray-700' : 'bg-white'
              }`}
            >
              <h3 className="mb-4 text-xl font-semibold">
                Ventes par Catégorie
              </h3>
              <div id="sales-chart" className="w-full h-[400px]"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
