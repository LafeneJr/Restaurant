import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { Banner } from "./components/Banner.tsx"
import { Resourse } from "./components/Resourse.tsx"
import { About } from "./components/About.tsx"
import { Footer } from "./components/Footer.tsx"
import { useEffect, useState } from "react"
import { Popup } from "./components/Popup.tsx"

import AOS from "aos";
import "aos/dist/aos.css";


export const App = () => {

  const [showPopup, setShowPopup] = useState(false);

  const handleClick = () => {
    setShowPopup(true);
  }

  useEffect(() => {
      AOS.init({
      offset: 100,
      duration: 800,
      easing: 'ease-in-sine',
      delay: 100,
  });
  AOS.refresh();
}, []);

  return (
    <div>
      <Navbar handleClick={handleClick} />
      <Hero />
      <Banner />
      <Resourse />
      <About handleClick={handleClick} />
      <Banner />
      <Footer />
      <Popup showPopup = {showPopup} setShowPopup = {setShowPopup} />
    </div>
  )
}
