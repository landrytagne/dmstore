import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Boutique from "./pages/Boutique";
import Apropos from "./pages/Apropos";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Inscription from "./pages/Inscription";
import Connexion from "./pages/Connexion";
import Accueil from "./pages/Accueil";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/boutique" element={<Boutique />} />
        <Route path="/apropos" element={<Apropos />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Connexion" element={<Connexion />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/Accueil" element={<Accueil />} />
      </Routes>
    </Router>
  );
}

export default App;
