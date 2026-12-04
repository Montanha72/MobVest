import { useState } from "react";
import Background from "./components/Backgroung";
import Header from "./components/Header";
import Menu from "./components/Menu";
import Home from "./pages/home";
import Modal from "./components/Modal";
import Footer from "./components/Footer";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Background isMenuOpen={isMenuOpen}>
      <Menu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen((current) => !current)}
        onModalClose={() => setIsModalOpen((current) => !current)}
      />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen((current) => !current)} />
      <Header
        isMenuOpen={isMenuOpen}
        onMenuClose={() => setIsMenuOpen((current) => !current)}
        onModalClose={() => setIsModalOpen((current) => !current)}
      />
      <Home />
      <Footer />
    </Background>
  );
}

export default App;
