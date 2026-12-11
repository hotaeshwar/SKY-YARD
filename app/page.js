import os from "os";
import SplashScreen from "@/app/components/SplashScreen";
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import Experiences from "@/app/components/Experiences";
import Menu from "@/app/components/Menu";
import Ambience from "@/app/components/Ambience";
import Gallery from "@/app/components/Gallery";
import Reservation from "@/app/components/Reservation";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import BackToTop from "@/app/components/BackToTop";

function getLanIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "";
}

export default function HomePage() {
  const lanIp = getLanIp();

  return (
    <>
      <SplashScreen />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Experiences />
        <Menu lanIp={lanIp} />
        <Ambience />
        <Gallery />
        <Reservation />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
