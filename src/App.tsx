import Header from "./components/Header";
import Hero from "./components/Hero";
import QueEsAtomy from "./components/QueEsAtomy";
import Beneficios from "./components/Beneficios";
import Productos from "./components/Productos";
import Modelo from "./components/Modelo";
import ParaQuien from "./components/ParaQuien";
import Testimonios from "./components/Testimonios";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans antialiased">
      <Header />
      <main>
        <Hero />
        <QueEsAtomy />
        <Beneficios />
        <Productos />
        <Modelo />
        <ParaQuien />
        <Testimonios />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
