import AOS from "aos"
import 'aos/dist/aos.css'
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import { useEffect } from "react";
import Gallery from "./components/Gallery";
import Products from "./components/Products";
import Message from "./components/Message";
import Art from "./components/Art";
import OrderProcess from "./components/OrderProcess";
import ContactUs from "./components/ContactUs";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <section>
      <Navbar />
      <Hero />
      <Gallery />
      <Products />
      <Message />
      <Art />
      <OrderProcess />
      <ContactUs />
    </section>
  )
}

export default App