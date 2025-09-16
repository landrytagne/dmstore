// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState } from "react";
const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });
  const [acceptPolicy, setAcceptPolicy] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };
  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };
  const faqData = [
    {
      category: "Produits",
      questions: [
        {
          question:
            "Quelle est la différence entre les perruques lace front et synthétiques ?",
          answer:
            "Les perruques lace front offrent un aspect plus naturel avec une ligne de cheveux invisible, tandis que les perruques synthétiques sont plus abordables et faciles d'entretien.",
        },
        {
          question: "Comment choisir la bonne taille de perruque ?",
          answer:
            "Mesurez votre tour de tête avec un mètre ruban. Nos perruques sont disponibles en tailles S (54-55cm), M (55-57cm) et L (57-59cm).",
        },
      ],
    },
    {
      category: "Livraison et Retours",
      questions: [
        {
          question: "Quels sont les délais de livraison ?",
          answer:
            "Livraison standard : 3-5 jours ouvrés. Livraison express : 24-48h. Livraison gratuite dès 75€ d'achat.",
        },
        {
          question: "Puis-je retourner un produit ?",
          answer:
            "Oui, vous avez 30 jours pour retourner un produit non utilisé dans son emballage d'origine.",
        },
      ],
    },
    {
      category: "Service Après-Vente",
      questions: [
        {
          question: "Comment entretenir ma perruque ?",
          answer:
            "Utilisez des produits spécialisés, lavez délicatement à l'eau tiède et laissez sécher à l'air libre sur un support adapté.",
        },
        {
          question: "Offrez-vous une garantie ?",
          answer:
            "Toutes nos perruques sont garanties 6 mois contre les défauts de fabrication.",
        },
      ],
    },
  ];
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
              <a
                href="https://readdy.ai/home/cdae3acd-4333-43f8-bb03-3f1875f9104e/005dd033-3b9a-4ad8-bc69-48a9a1109bd4"
                data-readdy="true"
                className="text-gray-500 cursor-pointer hover:text-gray-900"
              >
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
              <a href="#" className="font-medium text-pink-600 cursor-pointer">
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
      {/* Breadcrumb */}
      <div className="pt-20 pb-4 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-500">
            <a href="#" className="cursor-pointer hover:text-gray-900">
              Accueil
            </a>
            <i className="text-xs fas fa-chevron-right"></i>
            <span className="text-gray-900">Contact</span>
          </nav>
        </div>
      </div>
      {/* Page Header */}
      <div className="py-16 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            Contactez-nous
          </h1>
          <p className="max-w-3xl mx-auto text-xl text-gray-600">
            Notre équipe est là pour vous accompagner. N'hésitez pas à nous
            contacter pour toute question ou demande d'information.
          </p>
        </div>
      </div>
      {/* Contact Information */}
      <section className="py-16 bg-white">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 mb-16 md:grid-cols-3">
            <div className="p-6 text-center rounded-lg bg-gray-50">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full">
                <i className="text-2xl text-pink-600 fas fa-map-marker-alt"></i>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Adresse
              </h3>
              <p className="mb-4 text-gray-600">
                123 Avenue de la Beauté
                <br />
                75008 Paris, France
              </p>
              <a
                href="#"
                className="text-pink-600 cursor-pointer hover:text-pink-700"
              >
                Voir sur la carte
              </a>
            </div>
            <div className="p-6 text-center rounded-lg bg-gray-50">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full">
                <i className="text-2xl text-pink-600 fas fa-phone"></i>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Téléphone
              </h3>
              <p className="mb-2 text-gray-600">
                <a
                  href="tel:+33142857693"
                  className="cursor-pointer hover:text-pink-600"
                >
                  +33 1 42 85 76 93
                </a>
              </p>
              <p className="text-sm text-gray-500">
                Lun-Ven : 9h-18h
                <br />
                Sam : 10h-17h
              </p>
            </div>
            <div className="p-6 text-center rounded-lg bg-gray-50">
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full">
                <i className="text-2xl text-pink-600 fas fa-envelope"></i>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Email
              </h3>
              <p className="mb-2 text-gray-600">
                <a
                  href="mailto:contact@dmstore.fr"
                  className="cursor-pointer hover:text-pink-600"
                >
                  contact@dmstore.fr
                </a>
              </p>
              <p className="text-sm text-gray-500">Réponse sous 24h</p>
            </div>
          </div>
        </div>
      </section>
      {/* Map and Contact Form */}
      <section className="py-16 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Map */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-gray-900">
                Trouvez-nous
              </h2>
              <div className="relative flex items-center justify-center overflow-hidden bg-gray-300 rounded-lg h-96">
                <img
                  src="https://readdy.ai/api/search-image?query=modern%20beauty%20store%20exterior%20with%20elegant%20storefront%20glass%20windows%20and%20pink%20accents%20located%20on%20parisian%20avenue%20with%20clean%20urban%20architecture%20and%20professional%20signage&width=600&height=400&seq=map1&orientation=landscape"
                  alt="Localisation du magasin DMStore"
                  className="object-cover object-top w-full h-full"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
                  <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium shadow-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap !rounded-button">
                    <i className="mr-2 fas fa-external-link-alt"></i>
                    Ouvrir dans Google Maps
                  </button>
                </div>
              </div>
            </div>
            {/* Contact Form */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-gray-900">
                Envoyez-nous un message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="nom"
                    className="block mb-2 text-sm font-medium text-gray-700"
                  >
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="Votre nom complet"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block mb-2 text-sm font-medium text-gray-700"
                  >
                    Adresse email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="votre.email@exemple.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sujet"
                    className="block mb-2 text-sm font-medium text-gray-700"
                  >
                    Sujet *
                  </label>
                  <select
                    id="sujet"
                    name="sujet"
                    value={formData.sujet}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option value="information-produit">
                      Information produit
                    </option>
                    <option value="commande">Question sur ma commande</option>
                    <option value="livraison">Livraison</option>
                    <option value="retour">Retour/Échange</option>
                    <option value="technique">Support technique</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block mb-2 text-sm font-medium text-gray-700"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    placeholder="Décrivez votre demande en détail..."
                  ></textarea>
                </div>
                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="policy"
                    checked={acceptPolicy}
                    onChange={(e) => setAcceptPolicy(e.target.checked)}
                    className="mt-1 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                  />
                  <label
                    htmlFor="policy"
                    className="ml-3 text-sm text-gray-600 cursor-pointer"
                  >
                    J'accepte la{" "}
                    <a href="#" className="text-pink-600 hover:text-pink-700">
                      politique de confidentialité
                    </a>{" "}
                    et consens au traitement de mes données personnelles.
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={!acceptPolicy}
                  className="w-full bg-pink-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-pink-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap !rounded-button"
                >
                  Envoyer le message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl px-4 mx-auto sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">
              Questions Fréquentes
            </h2>
            <p className="text-xl text-gray-600">
              Trouvez rapidement les réponses à vos questions les plus courantes
            </p>
          </div>
          <div className="space-y-8">
            {faqData.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h3 className="pb-2 mb-4 text-xl font-semibold text-gray-900 border-b border-gray-200">
                  {category.category}
                </h3>
                <div className="space-y-4">
                  {category.questions.map((faq, faqIndex) => {
                    const globalIndex = categoryIndex * 10 + faqIndex;
                    return (
                      <div
                        key={faqIndex}
                        className="border border-gray-200 rounded-lg"
                      >
                        <button
                          onClick={() => toggleFaq(globalIndex)}
                          className="flex items-center justify-between w-full px-6 py-4 text-left transition-colors cursor-pointer hover:bg-gray-50"
                        >
                          <span className="font-medium text-gray-900">
                            {faq.question}
                          </span>
                          <i
                            className={`fas fa-chevron-${
                              expandedFaq === globalIndex ? "up" : "down"
                            } text-gray-400`}
                          ></i>
                        </button>
                        {expandedFaq === globalIndex && (
                          <div className="px-6 pb-4 text-gray-600 border-t border-gray-100">
                            <p className="pt-4">{faq.answer}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Social Media */}
      <section className="py-12 bg-gray-50">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-4 text-2xl font-bold text-gray-900">Suivez-nous</h2>
          <p className="mb-8 text-gray-600">
            Restez connectée avec nous sur les réseaux sociaux
          </p>
          <div className="flex justify-center space-x-6">
            <a
              href="https://readdy.ai/home/cdae3acd-4333-43f8-bb03-3f1875f9104e/a7e0a527-9064-4976-83f4-5ddf16448497"
              data-readdy="true"
              className="flex items-center justify-center w-12 h-12 text-white transition-colors bg-pink-600 rounded-full cursor-pointer hover:bg-pink-700"
            >
              <i className="text-lg fab fa-facebook"></i>
            </a>
            <a
              href="#"
              className="flex items-center justify-center w-12 h-12 text-white transition-colors bg-pink-600 rounded-full cursor-pointer hover:bg-pink-700"
            >
              <i className="text-lg fab fa-instagram"></i>
            </a>
            <a
              href="#"
              className="flex items-center justify-center w-12 h-12 text-white transition-colors bg-pink-600 rounded-full cursor-pointer hover:bg-pink-700"
            >
              <i className="text-lg fab fa-twitter"></i>
            </a>
            <a
              href="#"
              className="flex items-center justify-center w-12 h-12 text-white transition-colors bg-pink-600 rounded-full cursor-pointer hover:bg-pink-700"
            >
              <i className="text-lg fab fa-youtube"></i>
            </a>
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
  );
};
export default Contact;
