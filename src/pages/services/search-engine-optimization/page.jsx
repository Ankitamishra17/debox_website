
import React, { useState, useEffect } from 'react';

import { AboutSection } from '../common-components/About';
import FeatureCard from '../common-components/Why-It-Matters';
import KeypointsCard from '../common-components/Keypoints';
import PricingCard from '../common-components/Packages';
import WorkflowCard from '../common-components/Work-Flow';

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

    // SEO: Page title
    document.title = 'About Our Services | Your Brand Name';

    // SEO: Create or update meta tags
    const setMetaTag = (name, content, attribute = 'name') => {
      let tag = document.head.querySelector(
        `meta[${attribute}="${name}"]`
      );

      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, name);
        document.head.appendChild(tag);
      }

      tag.setAttribute('content', content);
    };

    setMetaTag(
      'description',
      'Learn more about our services, workflow, key benefits, and pricing plans.'
    );

    setMetaTag('robots', 'index, follow');

    setMetaTag(
      'og:title',
      'About Our Services | Your Brand Name',
      'property'
    );

    setMetaTag(
      'og:description',
      'Explore our services, workflow, benefits, and pricing plans.',
      'property'
    );

    setMetaTag('og:type', 'website', 'property');

    // Cleanup: Remove page-specific metadata when leaving this page
    return () => {
      document.title = 'Your Brand Name';

      document.head
        .querySelectorAll(
          'meta[name="description"], meta[name="robots"], meta[property="og:title"], meta[property="og:description"], meta[property="og:type"]'
        )
        .forEach((tag) => tag.remove());
    };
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
    <>
      <div>
        <style>
          {`
            @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Exo+2:wght@100;200;300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');
          `}
        </style>

        <AboutSection sections={aboutData} interval={5000} />

        <WorkflowCard
          steps={taxiServiceData.steps}
          title={taxiServiceData.title}
          subtitle={taxiServiceData.subtitle}
          primaryColor={taxiServiceData.primaryColor}
          secondaryColor={taxiServiceData.secondaryColor}
          ctaText={taxiServiceData.ctaText}
        />

        <div className="py-20 px-7 bg-[#000000]">
          <div className="mb-16 text-center">
            <h2
              className="text-6xl text-white font-bold mb-4"
              style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}
            >
              Why {''}
              <span className="text-[#4795fe]">It Matters</span>
            </h2>

            <p className="text-gray-400 text-lg">
              Discover the impact of our services on your business growth
            </p>
          </div>

          <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-5">
            {cardsData.map((card, index) => (
              <FeatureCard key={index} card={card} index={index} />
            ))}
          </div>
        </div>

        <div className="min-h-screen bg-[#000000] text-white flex items-center justify-center p-4 py-10">
          <div className="max-w-7xl w-full">
            <KeypointsCard
              keypoints={keypointsData}
              onPrimaryClick={handleGetStarted}
              onSecondaryClick={handleViewDocs}
            />
          </div>
        </div>
      </div>

      <div className="min-h-screen bg-black py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-6xl font-bold font-serif text-white mb-4"
              style={{
                fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
              }}
            >
              Choose{' '}
              <span className="text-[#4795fe]">Your Plan</span>
            </h2>

            <p className="text-gray-400 text-lg">
              Select the perfect package for your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mx-auto">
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
      </div>
    </>
  );
}

export default AboutPage;
