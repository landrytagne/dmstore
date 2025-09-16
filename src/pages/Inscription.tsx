// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState } from "react";
import Navbar from "../components/Navbar";
interface ConnexionProps {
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
const Connexion: React.FC<ConnexionProps> = ({
  showSearchBar,
  toggleSearchBar,
  searchQuery,
  setSearchQuery,
  handleSearchSubmit,
}) => {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [acceptTerms, setAcceptTerms] = useState<boolean>(false);
  const [isShopMenuOpen, setIsShopMenuOpen] = useState<boolean>(false);
   const [darkMode, setDarkMode] = useState<boolean>(false);
  // Form states
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });
  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  const toggleShopMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsShopMenuOpen(!isShopMenuOpen);
  };
  React.useEffect(() => {
    const closeShopMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("#shop-menu-container")) {
        setIsShopMenuOpen(false);
      }
    };
    document.addEventListener("click", closeShopMenu);
    return () => document.removeEventListener("click", closeShopMenu);
  }, []);
  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({ ...prev, [name]: value }));
  };
  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRegisterForm((prev) => ({ ...prev, [name]: value }));
  };
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login submitted:", loginForm);
  };
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic here
    console.log("Registration submitted:", registerForm);
  };
  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-gray-900 text-white" : "bg-cream-50 text-gray-800"
      }`}
    >
      {/* Header */}
      <header className={`${darkMode ? "bg-gray-800" : "bg-white"} shadow-md`}>
        {/* Top bar */}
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
      </header>
      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 min-h-[calc(100vh-200px)]">
        <div className="max-w-md mx-auto">
          <div
            className={`bg-white shadow-lg rounded-lg overflow-hidden ${
              darkMode ? "bg-gray-800 border border-gray-700" : ""
            }`}
          >
            {/* Tab navigation */}
            <div className="flex">
              <button
                className={`flex-1 py-4 text-center font-medium transition-colors duration-200 ${
                  activeTab === "login"
                    ? darkMode
                      ? "bg-gray-700 text-rose-300"
                      : "bg-rose-50 text-rose-600"
                    : darkMode
                    ? "bg-gray-800 text-gray-400"
                    : "bg-gray-100 text-gray-500"
                } cursor-pointer !rounded-button whitespace-nowrap`}
                onClick={() => setActiveTab("login")}
              >
                Connexion
              </button>
              <button
                className={`flex-1 py-4 text-center font-medium transition-colors duration-200 ${
                  activeTab === "register"
                    ? darkMode
                      ? "bg-gray-700 text-rose-300"
                      : "bg-rose-50 text-rose-600"
                    : darkMode
                    ? "bg-gray-800 text-gray-400"
                    : "bg-gray-100 text-gray-500"
                } cursor-pointer !rounded-button whitespace-nowrap`}
                onClick={() => setActiveTab("register")}
              >
                Inscription
              </button>
            </div>
            {/* Login form */}
            {activeTab === "login" && (
              <div className="p-8">
                <form onSubmit={handleLoginSubmit}>
                  <div className="mb-6">
                    <label
                      htmlFor="email"
                      className="block mb-2 text-sm font-medium"
                    >
                      Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <i className="text-gray-400 fas fa-envelope"></i>
                      </div>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={loginForm.email}
                        onChange={handleLoginChange}
                        className={`w-full pl-10 pr-3 py-2 rounded-md ${
                          darkMode
                            ? "bg-gray-700 border-gray-600"
                            : "bg-gray-50 border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm`}
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="password"
                      className="block mb-2 text-sm font-medium"
                    >
                      Mot de passe
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <i className="text-gray-400 fas fa-lock"></i>
                      </div>
                      <input
                        type="password"
                        id="password"
                        name="password"
                        value={loginForm.password}
                        onChange={handleLoginChange}
                        className={`w-full pl-10 pr-3 py-2 rounded-md ${
                          darkMode
                            ? "bg-gray-700 border-gray-600"
                            : "bg-gray-50 border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm`}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="remember-me"
                        checked={rememberMe}
                        onChange={() => setRememberMe(!rememberMe)}
                        className="w-4 h-4 border-gray-300 rounded cursor-pointer text-rose-600 focus:ring-rose-500"
                      />
                      <label
                        htmlFor="remember-me"
                        className="block ml-2 text-sm"
                      >
                        Se souvenir de moi
                      </label>
                    </div>
                    <div className="text-sm">
                      <a
                        href="#"
                        className={`font-medium ${
                          darkMode
                            ? "text-rose-300 hover:text-rose-200"
                            : "text-rose-600 hover:text-rose-500"
                        } cursor-pointer`}
                      >
                        Mot de passe oublié ?
                      </a>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className={`w-full py-2 px-4 ${
                      darkMode
                        ? "bg-rose-500 hover:bg-rose-600"
                        : "bg-rose-600 hover:bg-rose-700"
                    } text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                  >
                    Se connecter
                  </button>
                  <div className="mt-6">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div
                          className={`w-full border-t ${
                            darkMode ? "border-gray-600" : "border-gray-300"
                          }`}
                        ></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span
                          className={`px-2 ${
                            darkMode ? "bg-gray-800" : "bg-white"
                          }`}
                        >
                          Ou continuer avec
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-6">
                      <button
                        type="button"
                        className={`py-2 px-4 ${
                          darkMode
                            ? "bg-gray-700 hover:bg-gray-600"
                            : "bg-white hover:bg-gray-50"
                        } border ${
                          darkMode ? "border-gray-600" : "border-gray-300"
                        } rounded-md shadow-sm text-sm font-medium flex justify-center items-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 !rounded-button whitespace-nowrap cursor-pointer`}
                      >
                        <i className="mr-2 text-red-500 fab fa-google"></i>
                        Google
                      </button>
                      <button
                        type="button"
                        className={`py-2 px-4 ${
                          darkMode
                            ? "bg-gray-700 hover:bg-gray-600"
                            : "bg-white hover:bg-gray-50"
                        } border ${
                          darkMode ? "border-gray-600" : "border-gray-300"
                        } rounded-md shadow-sm text-sm font-medium flex justify-center items-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 !rounded-button whitespace-nowrap cursor-pointer`}
                      >
                        <i className="mr-2 text-blue-600 fab fa-facebook"></i>
                        Facebook
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            )}
            {/* Register form */}
            {activeTab === "register" && (
              <div className="p-8">
                <form onSubmit={handleRegisterSubmit}>
                  <div className="mb-6">
                    <label
                      htmlFor="fullName"
                      className="block mb-2 text-sm font-medium"
                    >
                      Nom complet
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <i className="text-gray-400 fas fa-user"></i>
                      </div>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={registerForm.fullName}
                        onChange={handleRegisterChange}
                        className={`w-full pl-10 pr-3 py-2 rounded-md ${
                          darkMode
                            ? "bg-gray-700 border-gray-600"
                            : "bg-gray-50 border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm`}
                        placeholder="Jean Dupont"
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="register-email"
                      className="block mb-2 text-sm font-medium"
                    >
                      Email
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <i className="text-gray-400 fas fa-envelope"></i>
                      </div>
                      <input
                        type="email"
                        id="register-email"
                        name="email"
                        value={registerForm.email}
                        onChange={handleRegisterChange}
                        className={`w-full pl-10 pr-3 py-2 rounded-md ${
                          darkMode
                            ? "bg-gray-700 border-gray-600"
                            : "bg-gray-50 border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm`}
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="register-password"
                      className="block mb-2 text-sm font-medium"
                    >
                      Mot de passe
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <i className="text-gray-400 fas fa-lock"></i>
                      </div>
                      <input
                        type="password"
                        id="register-password"
                        name="password"
                        value={registerForm.password}
                        onChange={handleRegisterChange}
                        className={`w-full pl-10 pr-3 py-2 rounded-md ${
                          darkMode
                            ? "bg-gray-700 border-gray-600"
                            : "bg-gray-50 border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm`}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="confirm-password"
                      className="block mb-2 text-sm font-medium"
                    >
                      Confirmer le mot de passe
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <i className="text-gray-400 fas fa-lock"></i>
                      </div>
                      <input
                        type="password"
                        id="confirm-password"
                        name="confirmPassword"
                        value={registerForm.confirmPassword}
                        onChange={handleRegisterChange}
                        className={`w-full pl-10 pr-3 py-2 rounded-md ${
                          darkMode
                            ? "bg-gray-700 border-gray-600"
                            : "bg-gray-50 border-gray-300"
                        } focus:outline-none focus:ring-2 focus:ring-rose-500 text-sm`}
                        placeholder="••••••••"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex items-center mb-6">
                    <input
                      type="checkbox"
                      id="accept-terms"
                      checked={acceptTerms}
                      onChange={() => setAcceptTerms(!acceptTerms)}
                      className="w-4 h-4 border-gray-300 rounded cursor-pointer text-rose-600 focus:ring-rose-500"
                      required
                    />
                    <label
                      htmlFor="accept-terms"
                      className="block ml-2 text-sm"
                    >
                      J'accepte les{" "}
                      <a
                        href="#"
                        className={`font-medium ${
                          darkMode
                            ? "text-rose-300 hover:text-rose-200"
                            : "text-rose-600 hover:text-rose-500"
                        } cursor-pointer`}
                      >
                        conditions d'utilisation
                      </a>
                    </label>
                  </div>
                  <button
                    type="submit"
                    className={`w-full py-2 px-4 ${
                      darkMode
                        ? "bg-rose-500 hover:bg-rose-600"
                        : "bg-rose-600 hover:bg-rose-700"
                    } text-white font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 transition-colors duration-200 !rounded-button whitespace-nowrap cursor-pointer`}
                  >
                    S'inscrire
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer
        className={`${
          darkMode ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"
        } py-12`}
      >
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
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
            <div>
              <h3 className="mb-4 text-lg font-semibold">Liens Rapides</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="https://readdy.ai/home/cdae3acd-4333-43f8-bb03-3f1875f9104e/842b1c2e-8887-4e96-a1cf-8c722314d119"
                    data-readdy="true"
                    className="cursor-pointer hover:underline"
                  >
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
            <div>
              <h3 className="mb-4 text-lg font-semibold">Newsletter</h3>
              <p className="mb-4 text-sm">
                Inscrivez-vous pour recevoir nos dernières offres et nouveautés.
              </p>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className={`flex-grow px-3 py-2 text-sm rounded-l-md border-none focus:outline-none focus:ring-2 focus:ring-rose-500 ${
                    darkMode ? "bg-gray-700" : "bg-white"
                  }`}
                />
                <button
                  type="submit"
                  className={`px-4 py-2 ${
                    darkMode
                      ? "bg-rose-500 hover:bg-rose-600"
                      : "bg-rose-600 hover:bg-rose-700"
                  } text-white text-sm font-medium rounded-r-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 !rounded-button whitespace-nowrap cursor-pointer`}
                >
                  S'abonner
                </button>
              </form>
            </div>
          </div>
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
    </div>
  );
};
export default Connexion;
