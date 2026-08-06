import React from "react";

import "./HomePage.css";
import Hero from "../../components/Hero/Hero";
import FeatureShowcase from "../../components/FeatureShowcase/FeatureShowcase";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <FeatureShowcase />
    </div>
  );
};

export default HomePage;
