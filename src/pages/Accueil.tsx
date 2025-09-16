// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState } from "react";
const Accueil: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const values = [
    {
      icon: "fas fa-heart",
      title: "Passion",
      description:
        "Notre passion pour la beauté et l'excellence guide chacune de nos créations et services.",
    },
    {
      icon: "fas fa-gem",
      title: "Qualité Premium",
      description:
        "Nous sélectionnons uniquement les matériaux les plus fins pour garantir une qualité exceptionnelle.",
    },
    {
      icon: "fas fa-users",
      title: "Écoute Client",
      description:
        "Chaque cliente est unique, nous personnalisons nos conseils selon vos besoins spécifiques.",
    },
    {
      icon: "fas fa-leaf",
      title: "Éthique",
      description:
        "Nous nous engageons pour des pratiques durables et respectueuses de l'environnement.",
    },
  ];
  const team = [
    {
      name: "Marie Dubois",
      role: "Fondatrice & Directrice",
      image:
        "https://readdy.ai/api/search-image?query=professional%20business%20woman%20portrait%20with%20elegant%20styling%20confident%20smile%20in%20modern%20office%20setting%20with%20soft%20natural%20lighting%20and%20neutral%20background&width=300&height=300&seq=team1&orientation=squarish",
      bio: "Experte en beauté avec plus de 15 ans d'expérience dans l'industrie capillaire.",
    },
    {
      name: "Sophie Martin",
      role: "Responsable Qualité",
      image:
        "https://readdy.ai/api/search-image?query=professional%20woman%20quality%20manager%20portrait%20with%20sophisticated%20appearance%20in%20clean%20modern%20workspace%20with%20soft%20lighting%20and%20minimal%20background&width=300&height=300&seq=team2&orientation=squarish",
      bio: "Spécialiste en contrôle qualité, elle veille à l'excellence de chaque produit.",
    },
    {
      name: "Léa Rousseau",
      role: "Styliste Conseil",
      image:
        "https://readdy.ai/api/search-image?query=creative%20hair%20stylist%20professional%20portrait%20with%20artistic%20flair%20in%20modern%20salon%20environment%20with%20elegant%20lighting%20and%20clean%20background&width=300&height=300&seq=team3&orientation=squarish",
      bio: "Créatrice de tendances, elle accompagne nos clientes dans leurs choix stylistiques.",
    },
  ];
  const testimonials = [
    {
      name: "Claire Moreau",
      text: "DMStore a transformé ma confiance en moi. La qualité de leurs perruques est exceptionnelle et le service client irréprochable.",
      rating: 5,
      date: "Janvier 2025",
    },
    {
      name: "Isabelle Leroy",
      text: "Des produits de qualité premium et des conseils personnalisés. Je recommande vivement DMStore à toutes mes amies.",
      rating: 5,
      date: "Décembre 2024",
    },
    {
      name: "Nathalie Petit",
      text: "Service impeccable et livraison rapide. Ma perruque est parfaitement adaptée à mon style de vie.",
      rating: 5,
      date: "Novembre 2024",
    },
  ];
  const certifications = [
    { name: "ISO 9001", icon: "fas fa-certificate" },
    { name: "CE Conformité", icon: "fas fa-check-circle" },
    { name: "Qualité Premium", icon: "fas fa-star" },
    { name: "Satisfaction Client", icon: "fas fa-thumbs-up" },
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
                href="https://readdy.ai/home/cdae3acd-4333-43f8-bb03-3f1875f9104e/b800a128-cbda-45ed-ab20-bfa542c2ca1d"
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
              <a href="#" className="font-medium text-pink-600 cursor-pointer">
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
      {/* Hero Section */}
      <div className="relative flex items-center justify-center mt-16 h-96 bg-gradient-to-r from-pink-50 to-purple-50">
        <div
          className="absolute inset-0 bg-center bg-cover"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=elegant%20beauty%20salon%20interior%20with%20modern%20design%20soft%20pink%20and%20purple%20tones%20luxury%20atmosphere%20with%20natural%20lighting%20and%20sophisticated%20decor%20elements&width=1440&height=400&seq=hero1&orientation=landscape')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-pink-50/90 to-purple-50/90"></div>
        </div>
        <div className="relative max-w-4xl px-4 mx-auto text-center">
          <h1 className="mb-6 text-5xl font-bold text-gray-900">
            À Propos de DMStore
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-gray-700">
            Depuis plus de 10 ans, nous révolutionnons l'univers de la beauté
            capillaire avec des perruques et accessoires d'exception.
          </p>
        </div>
      </div>
      {/* Histoire et Mission */}
      <section className="py-20 bg-white">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=elegant%20woman%20founder%20in%20luxury%20beauty%20salon%20surrounded%20by%20premium%20wigs%20and%20accessories%20with%20warm%20professional%20lighting%20and%20sophisticated%20interior%20design&width=600&height=400&seq=story1&orientation=landscape"
                alt="Notre Histoire"
                className="object-cover object-top w-full rounded-lg shadow-lg h-96"
              />
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold text-gray-900">
                Notre Histoire
              </h2>
              <p className="mb-6 leading-relaxed text-gray-600">
                Fondée en 2014 par Marie Dubois, passionnée de beauté et experte
                en coiffure, DMStore est née d'une vision simple : permettre à
                chaque femme de révéler sa beauté naturelle grâce à des
                perruques et accessoires d'exception.
              </p>
              <p className="mb-6 leading-relaxed text-gray-600">
                Depuis nos débuts, nous avons accompagné plus de 50 000 clientes
                dans leur quête de beauté et de confiance en soi. Notre
                expertise reconnue et notre engagement qualité font de nous le
                leader français de la perruque premium.
              </p>
              <div className="p-6 rounded-lg bg-pink-50">
                <h3 className="mb-3 text-xl font-semibold text-gray-900">
                  Notre Mission
                </h3>
                <p className="leading-relaxed text-gray-700">
                  Offrir à chaque femme la possibilité de s'exprimer librement à
                  travers sa coiffure, en proposant des solutions capillaires
                  innovantes, confortables et d'une qualité irréprochable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Nos Valeurs */}
      <section className="py-20 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">
              Nos Valeurs
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-gray-600">
              Des principes fondamentaux qui guident chacune de nos actions et
              définissent notre identité.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="p-8 transition-shadow bg-white rounded-lg shadow-sm cursor-pointer hover:shadow-md"
              >
                <div className="text-center">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full">
                    <i className={`${value.icon} text-2xl text-pink-600`}></i>
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-gray-900">
                    {value.title}
                  </h3>
                  <p className="leading-relaxed text-gray-600">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Notre Expertise */}
      <section className="py-20 bg-white">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">
              Notre Expertise
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-gray-600">
              Une maîtrise technique et artistique au service de votre beauté.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 mb-12 lg:grid-cols-3">
            <div className="text-center">
              <img
                src="https://readdy.ai/api/search-image?query=premium%20lace%20front%20wig%20display%20on%20elegant%20mannequin%20head%20in%20luxury%20boutique%20setting%20with%20professional%20lighting%20and%20clean%20white%20background&width=400&height=300&seq=expertise1&orientation=landscape"
                alt="Perruques Lace Front"
                className="object-cover object-top w-full h-48 mb-4 rounded-lg"
              />
              <h3 className="mb-2 text-xl font-semibold text-gray-900">
                Perruques Lace Front
              </h3>
              <p className="text-gray-600">
                Technologie de pointe pour un rendu ultra-naturel et invisible.
              </p>
            </div>
            <div className="text-center">
              <img
                src="https://readdy.ai/api/search-image?query=synthetic%20hair%20wig%20collection%20with%20various%20colors%20and%20styles%20arranged%20professionally%20in%20modern%20salon%20with%20soft%20lighting%20and%20neutral%20background&width=400&height=300&seq=expertise2&orientation=landscape"
                alt="Cheveux Synthétiques"
                className="object-cover object-top w-full h-48 mb-4 rounded-lg"
              />
              <h3 className="mb-2 text-xl font-semibold text-gray-900">
                Fibres Synthétiques
              </h3>
              <p className="text-gray-600">
                Matériaux innovants résistants et faciles d'entretien.
              </p>
            </div>
            <div className="text-center">
              <img
                src="https://readdy.ai/api/search-image?query=hair%20accessories%20collection%20including%20clips%20bands%20and%20styling%20tools%20elegantly%20displayed%20in%20luxury%20beauty%20store%20with%20professional%20lighting&width=400&height=300&seq=expertise3&orientation=landscape"
                alt="Accessoires Premium"
                className="object-cover object-top w-full h-48 mb-4 rounded-lg"
              />
              <h3 className="mb-2 text-xl font-semibold text-gray-900">
                Accessoires Premium
              </h3>
              <p className="text-gray-600">
                Compléments indispensables pour sublimer vos coiffures.
              </p>
            </div>
          </div>
          {/* Certifications */}
          <div className="p-8 rounded-lg bg-gray-50">
            <h3 className="mb-8 text-2xl font-semibold text-center text-gray-900">
              Nos Certifications Qualité
            </h3>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {certifications.map((cert, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-3 bg-white rounded-full shadow-sm">
                    <i className={`${cert.icon} text-2xl text-green-600`}></i>
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    {cert.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* L'Équipe */}
      <section className="py-20 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">
              Notre Équipe
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-gray-600">
              Des expertes passionnées au service de votre beauté et de votre
              satisfaction.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {team.map((member, index) => (
              <div
                key={index}
                className="overflow-hidden transition-shadow bg-white rounded-lg shadow-sm hover:shadow-md"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="object-cover object-top w-full h-64"
                />
                <div className="p-6 text-center">
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="mb-3 font-medium text-pink-600">
                    {member.role}
                  </p>
                  <p className="text-sm leading-relaxed text-gray-600">
                    {member.bio}
                  </p>
                  <div className="flex justify-center mt-4 space-x-4">
                    <i className="text-gray-400 cursor-pointer fab fa-linkedin hover:text-pink-600"></i>
                    <i className="text-gray-400 cursor-pointer fab fa-twitter hover:text-pink-600"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Témoignages Clients */}
      <section className="py-20 bg-white">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900">
              Témoignages Clients
            </h2>
            <p className="max-w-3xl mx-auto text-xl text-gray-600">
              Découvrez ce que nos clientes pensent de nos produits et services.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="p-8 text-center rounded-lg bg-gray-50">
              <div className="mb-6">
                {[...Array(testimonials[activeTestimonial].rating)].map(
                  (_, i) => (
                    <i
                      key={i}
                      className="mr-1 text-xl text-yellow-400 fas fa-star"
                    ></i>
                  )
                )}
              </div>
              <blockquote className="mb-6 text-xl italic leading-relaxed text-gray-700">
                "{testimonials[activeTestimonial].text}"
              </blockquote>
              <div>
                <p className="font-semibold text-gray-900">
                  {testimonials[activeTestimonial].name}
                </p>
                <p className="text-sm text-gray-500">
                  {testimonials[activeTestimonial].date}
                </p>
              </div>
            </div>
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full cursor-pointer whitespace-nowrap !rounded-button ${
                    index === activeTestimonial ? "bg-pink-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Contact Rapide */}
      <section className="py-20 bg-gradient-to-r from-pink-500 to-purple-600">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-white">
            Prête à Découvrir DMStore ?
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-xl text-pink-100">
            Contactez nos expertes pour des conseils personnalisés et trouvez la
            perruque parfaite pour vous.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <button className="bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap !rounded-button">
              Nous Contacter
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-pink-600 transition-colors cursor-pointer whitespace-nowrap !rounded-button">
              Voir Nos Produits
            </button>
          </div>
          <div className="grid grid-cols-1 gap-8 mt-12 text-center md:grid-cols-3">
            <div>
              <i className="mb-3 text-3xl text-white fas fa-phone"></i>
              <p className="text-pink-100">01 42 86 95 74</p>
            </div>
            <div>
              <i className="mb-3 text-3xl text-white fas fa-envelope"></i>
              <p className="text-pink-100">contact@dmstore.fr</p>
            </div>
            <div>
              <i className="mb-3 text-3xl text-white fas fa-map-marker-alt"></i>
              <p className="text-pink-100">Paris, France</p>
            </div>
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
              <h4 className="mb-4 font-medium">Newsletter</h4>
              <p className="mb-4 text-sm text-gray-400">
                Recevez nos dernières actualités et offres exclusives.
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-3 py-2 text-sm bg-gray-800 border border-gray-700 rounded-l-md focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
                <button className="bg-pink-600 px-4 py-2 rounded-r-md hover:bg-pink-700 transition-colors cursor-pointer whitespace-nowrap !rounded-button">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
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
export default Accueil;
