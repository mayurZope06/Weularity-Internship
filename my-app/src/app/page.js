import Image from "next/image";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import ServicesCard from "../components/ServicesCards";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <ServicesCard />
      <Footer />
    </div>
  );
}
