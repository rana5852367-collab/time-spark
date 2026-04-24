import About from "@/component/About";
import CTA from "@/component/CTA";
import Footer from "@/component/Footer";
import Header from "@/component/Header";
import Hero from "@/component/Hero";
import Testimonials from "@/component/Testimonial";
import Watches from "@/component/Watches";
import WatchVideo from "@/component/Watchvedio";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Watches />
      <CTA />
      <Testimonials/>
      <WatchVideo />
    
    </div>
   );
}
