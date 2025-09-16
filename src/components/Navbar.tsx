import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSun,
  faMoon,
  faChevronDown,
  faUser,
  faHeart,
  faShoppingBag,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";
import { NavLink } from "react-router-dom";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  isShopMenuOpen: boolean;
  toggleShopMenu: (e: React.MouseEvent) => void;
  showSearchBar: boolean;
  toggleSearchBar: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  handleSearchSubmit: (e: React.FormEvent) => void;
}

const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  toggleDarkMode,
  isShopMenuOpen,
  toggleShopMenu,
  showSearchBar,
  toggleSearchBar,
  searchQuery,
  setSearchQuery,
  handleSearchSubmit,
}) => {
  // Fonction pour définir le style actif des liens
  const activeLinkStyle = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "pb-1 border-b-2 text-rose-500 border-rose-500"
      : "hover:text-rose-500 cursor-pointer";

  return (
    <header className={`${darkMode ? "bg-gray-800" : "bg-white"} shadow-md`}>
      <div className="container flex flex-col items-center justify-between px-4 py-4 mx-auto md:flex-row">
        {/* Logo */}
        <h1 className="text-3xl font-bold">
          <span className={`${darkMode ? "text-rose-300" : "text-rose-500"}`}>
            DM
          </span>
          Store
        </h1>

        {/* Menu principal */}
        <nav className="flex-grow max-w-2xl">
          <ul className="flex justify-center space-x-6 text-sm font-medium">
            <li>
              <NavLink to="/" className={activeLinkStyle}>
                Accueil
              </NavLink>
            </li>
            <li>
              <NavLink to="/Boutique" className={activeLinkStyle}>
                Boutique
              </NavLink>
            </li>
            <li>
              <NavLink to="/Apropos" className={activeLinkStyle}>
                À propos
              </NavLink>
            </li>
            <li>
              <NavLink to="/Blog" className={activeLinkStyle}>
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink to="/Contact" className={activeLinkStyle}>
                Contact
              </NavLink>
              <NavLink to="/Accueil" className={activeLinkStyle}>
                Accueil
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Icônes à droite */}
        <div className="flex items-center mt-4 space-x-4 md:mt-0">
          <FontAwesomeIcon icon={faUser} className="cursor-pointer" />
          <FontAwesomeIcon icon={faHeart} className="cursor-pointer" />
          <div className="relative cursor-pointer">
            <FontAwesomeIcon icon={faShoppingBag} />
            <span
              className={`absolute -top-2 -right-2 w-5 h-5 rounded-full ${
                darkMode ? "bg-rose-400" : "bg-rose-500"
              } text-white text-xs flex items-center justify-center`}
            >
              0
            </span>
          </div>
          <button onClick={toggleSearchBar} className="cursor-pointer">
            <FontAwesomeIcon icon={faSearch} />
          </button>

          {/* Boutons Connexion et DarkMode */}
          <div className="flex items-center justify-center p-2 gap-8 px-[4rem]">
            <NavLink
              to="/Connexion"
              className={`text-sm font-medium transition-transform duration-150 hover:text-rose-500 hover:scale-105 
                    darkMode
                  ? "bg-gray-700 text-white"
                  : "bg-gray-200 text-gray-800"
              `}
            >
              Se connecter
            </NavLink>
            <NavLink to="/Inscription">
              <button
                className={`px-2 py-1 ${
                  darkMode
                    ? "bg-rose-500 hover:bg-rose-600"
                    : "bg-rose-600 hover:bg-rose-700"
                } text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200`}
              >
                S'inscrite
              </button>
            </NavLink>
            <button
              onClick={toggleDarkMode}
              className={`hover:scale-110 w-[30px] h-[30px] transition-transform duration-200 p-3 rounded-full focus:outline-none flex items-center justify-center ${
                darkMode
                  ? "bg-gray-700 text-white"
                  : "bg-gray-200 text-gray-800"
              }`}
            >
              <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
            </button>
          </div>
        </div>
      </div>

      {/* Barre de recherche */}
      {showSearchBar && (
        <div
          className={`py-3 px-4 ${
            darkMode ? "bg-gray-700" : "bg-gray-50"
          } transition-all duration-300`}
        >
          <form
            onSubmit={handleSearchSubmit}
            className="container flex mx-auto"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher des produits..."
              className={`w-full px-4 py-2 rounded-l-md focus:outline-none text-sm ${
                darkMode
                  ? "bg-gray-600 text-white"
                  : "bg-gray-200 text-gray-800"
              }`}
            />
            <button
              type="submit"
              className={`px-4 py-2 ${
                darkMode
                  ? "bg-rose-500 hover:bg-rose-600"
                  : "bg-rose-600 hover:bg-rose-700"
              } text-white rounded-r-md focus:outline-none`}
            >
              <FontAwesomeIcon icon={faSearch} />
            </button>
          </form>
        </div>
      )}
    </header>
  );
};

export default Navbar;
