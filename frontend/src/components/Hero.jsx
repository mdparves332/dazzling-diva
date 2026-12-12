
import { useLocation } from "react-router-dom";
import "./Hero.css";
import heroImage from "../assets/hero-2.jpg";

function Hero() {
  const location = useLocation();

  const hiddenPages = [
    "/login",
    "/signup",
  ];

  const isProductDetails = location.pathname.startsWith("/product/");

  if (hiddenPages.includes(location.pathname) || isProductDetails) {
    return null;
  }

  return (
    <section className="hero-slider">
      <div className="hero-image-wrapper">
        <img
          src={heroImage}
          alt="Dazzling Diva Royal Fashion Collection"
          className="hero-image active"
        />
      </div>
    </section>
  );
}

export default Hero;
