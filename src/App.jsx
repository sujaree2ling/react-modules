import "./App.css";
import { FAQ } from "./components/faq";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { MainContent } from "./components/maincontent";
import { ProductSection } from "./components/productsection";


function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
