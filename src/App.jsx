import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

import Home from "./pages/Home.jsx";
import RentACarIslamabad from "./pages/RentACarIslamabad.jsx";
import PickAndDropIslamabad from "./pages/PickAndDropIslamabad.jsx";
import AirportTransfer from "./pages/AirportTransfer.jsx";
import BahriaEnclave from "./pages/BahriaEnclave.jsx";
import ParkViewCity from "./pages/ParkViewCity.jsx";
import Fleet from "./pages/Fleet.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";
import { BlogIndex, BlogPost } from "./pages/Blog.jsx";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rent-a-car-islamabad" element={<RentACarIslamabad />} />
          <Route path="/pick-and-drop-islamabad" element={<PickAndDropIslamabad />} />
          <Route path="/airport-transfer-islamabad" element={<AirportTransfer />} />
          <Route path="/rent-a-car-bahria-enclave" element={<BahriaEnclave />} />
          <Route
            path="/rent-a-car-park-view-city-islamabad"
            element={<ParkViewCity />}
          />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
