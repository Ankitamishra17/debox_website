
import React, { useEffect, useState } from 'react';

import { AboutSection } from '../../common-components/About';
import FeatureCard from '../../common-components/Why-It-Matters';
import KeypointsCard from '../../common-components/Keypoints';
import PricingCard from '../../common-components/Packages';
import WorkflowCard from '../../common-components/Work-Flow';

import {
  aboutData,
  cardsData,
  keypointsData,
  pricingPlans,
  taxiServiceData,
} from './data';

function AboutPage() {
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleGetStarted = () => {
    console.log('Get Started clicked');
    // Add your navigation or action here
  };

  const handleViewDocs = () => {
    console.log('View Documentation clicked');
    // Add your navigation or action here
  };

  return (
    <main className="bg-black text-white min-h-screen">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

          .about-page-heading {
            font-family: 'Orbitron', 'Rajdhani', 'Exo 2', sans-serif;
          }

          @media (prefers-reduced-motion: reduce) {
            .about-page-section {
              scroll-behavior: auto !important;
            }
          }
        `}
      </style>

      {/* About Section */}
      <section
        className="about-page-section"
        aria-label="About our company"
      >
        <AboutSection
          sections={aboutData}
          interval={5000}
        />
      </section>

      {/* Workflow Section */}
      <section
        className="about-page-section"
        aria-label="Our workflow"
      >
        <WorkflowCard
          steps={taxiServiceData.steps}
          title={taxiServiceData.title}
          subtitle={taxiServiceData.subtitle}
          primaryColor={taxiServiceData.primaryColor}
          secondaryColor={taxiServiceData.secondaryColor}
          ctaText={taxiServiceData.ctaText}
        />
      </section>

      {/* Why It Matters Section */}
      <section
        className="about-page-section py-20 px-5 sm:px-7 bg-black"
        aria-labelledby="why-it-matters-heading"
      >
        <div className="mb-12 sm:mb-16 text-center">
          <h2
            id="why-it-matters-heading"
            className="about-page-heading text-3xl sm:text-4xl lg:text-6xl text-white font-bold mb-4"
          >
            Why <span className="text-[#4795fe]">It Matters</span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto">
            Discover the impact of our services on your business growth
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cardsData.map((card, index) => (
            <FeatureCard
              key={card.id ?? index}
              card={card}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Keypoints Section */}
      <section
        className="about-page-section bg-black text-white flex items-center justify-center px-4 py-12 sm:py-16 lg:py-20"
        aria-label="Our key benefits"
      >
        <div className="max-w-7xl w-full mx-auto">
          <KeypointsCard
            keypoints={keypointsData}
            onPrimaryClick={handleGetStarted}
            onSecondaryClick={handleViewDocs}
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section
        className="about-page-section bg-black py-16 px-4 sm:px-6 lg:px-8"
        aria-labelledby="pricing-heading"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2
              id="pricing-heading"
              className="about-page-heading text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4"
            >
              Choose <span className="text-[#4795fe]">Your Plan</span>
            </h2>

            <p className="text-gray-400 text-base sm:text-lg">
              Select the perfect package for your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={plan.id ?? index}
                plan={plan}
                isHovered={hoveredCard === index}
                onHover={() => setHoveredCard(index)}
                onLeave={() => setHoveredCard(null)}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
