import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import heroCharacterAsset from "@/assets/edna_animated.gif.asset.json";
import heroHeading from "@/assets/hero-heading.png";

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-background py-12 md:py-20">
      <div className="container flex flex-col md:flex-row items-center gap-8">
        {/* Character */}
        <div
          className={`relative flex-shrink-0 w-64 md:w-[380px] transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`
          }>
          
          <img
            src={heroCharacterAsset.url}
            alt="Edna - EduRapport mascot"
            className="relative z-10 w-full animate-float drop-shadow-2xl"
            style={{ animationDuration: "4s" }} />
          
          {/* Speech bubble */}
          





          
        </div>

        {/* Text */}
        <div
          className={`flex-1 text-center md:text-left transition-all duration-1000 delay-300 ease-out ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`
          }>
          
          <img src={heroHeading} alt="Your One-stop for Learning the Easy Way" className="max-w-xs md:max-w-md lg:max-w-lg w-full object-cover text-right" />
          <div className="flex flex-wrap gap-4 mt-8 justify-center md:justify-start">
            <Link
              to="/subjects"
              className="gradient-primary text-primary-foreground font-bold px-8 py-3 rounded-full text-sm hover:opacity-90 transition-opacity hover-scale">
              
              Explore Subjects
            </Link>
            <Link
              to="/subjects"
              className="border-2 border-foreground text-foreground font-bold px-8 py-3 rounded-full text-sm hover:bg-muted transition-colors hover-scale">
              learn for free
            </Link>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;