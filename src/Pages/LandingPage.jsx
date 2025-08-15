import React from "react";
import rentalImage from "../assets/Rental.png";
import containerImage from "../assets/container.png";
import testimonialImage from "../assets/Testimonal.png";
import cTAImage from "../assets/CTA.png";
import infoImage from "../assets/info.png";

export default function LandingPage() {
  return (
    <div className="w-full bg-white">
      
      {/* Rental Section */}
      <section className="w-full">
        <img
          src={rentalImage}
          alt="Rental Section"
          className="w-full h-auto object-cover"
        />
      </section>

      {/* Container / Info Section */}
      <section className="w-full">
        <img
          src={cTAImage}
          alt="Info Section"
          className="w-full h-auto object-cover"
        />
      </section>

      {/* Container / Info Section */}
      <section className="w-full">
        <img
          src={containerImage}
          alt="Info Section"
          className="w-full h-auto object-cover"
        />
      </section>

      {/* Testimonials Section */}
      <section className="w-full">
        <img
          src={testimonialImage}
          alt="Testimonials Section"
          className="w-full h-auto object-cover"
        />
      </section>
      {/* Container / Info Section */}
      <section className="w-full">
        <img
          src={infoImage}
          alt="Info Section"
          className="w-full h-auto object-cover"
        />
      </section>

    </div>
  );
}
