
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
    <main className="min-h-screen bg-black text-white">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

          .about-page-heading {
            font-family: 'Orbitron', 'Rajdhani', 'Exo 2', sans-serif;
          }
        `}
      </style>

      {/* About Section */}
      <section aria-label="About our services">
        <AboutSection
          sections={aboutData}
          interval={5000}
        />
      </section>

      {/* Workflow Section */}
      <section aria-label="Our workflow">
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
        className="bg-black px-4 py-16 sm:px-7 sm:py-20"
        aria-labelledby="why-it-matters-heading"
      >
        <div className="mb-10 text-center sm:mb-16">
          <h2
            id="why-it-matters-heading"
            className="about-page-heading mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl xl:text-6xl"
          >
            Why{' '}
            <span className="text-[#4795fe]">
              It Matters
            </span>
          </h2>

          <p className="mx-auto max-w-3xl text-base text-gray-400 sm:text-lg">
            Discover the impact of our services on your business growth
          </p>
        </div>

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cardsData.map((card, index) => (
            <FeatureCard
              key={index}
              card={card}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* Keypoints Section */}
      <section
        className="flex items-center justify-center bg-black px-4 py-10 text-white sm:px-6 sm:py-16 lg:py-20"
        aria-label="Key benefits"
      >
        <div className="mx-auto w-full max-w-7xl">
          <KeypointsCard
            keypoints={keypointsData}
            onPrimaryClick={handleGetStarted}
            onSecondaryClick={handleViewDocs}
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section
        className="bg-black px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
        aria-labelledby="pricing-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center sm:mb-16">
            <h2
              id="pricing-heading"
              className="about-page-heading mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl xl:text-6xl"
            >
              Choose{' '}
              <span className="text-[#4795fe]">
                Your Plan
              </span>
            </h2>

            <p className="text-base text-gray-400 sm:text-lg">
              Select the perfect package for your business needs
            </p>
          </div>

          <div className="mx-auto grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={index}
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
