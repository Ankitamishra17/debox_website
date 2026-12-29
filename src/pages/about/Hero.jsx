
import React from "react";
import { Link } from "react-router-dom";

const TechWelcomePage = () => {
  const features = [
    "Custom Web & Mobile Development",
    "Website Maintenance & Graphic Design",
    "Google Business Profile & Ads Solutions",
  ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-black text-white">
      <section
        aria-labelledby="hero-heading"
        className="relative px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20 xl:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid min-h-[85vh] grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">

            {/* Left Side: Hero Content */}
            <div className="order-2 space-y-5 sm:space-y-6 lg:order-1 lg:space-y-8">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#4795fe]/30 bg-[#4795fe]/10 px-3 py-1.5 sm:px-4 sm:py-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#4795fe]"
                />

                <span className="text-[10px] font-semibold tracking-wider text-[#4795fe] sm:text-xs lg:text-sm">
                  INNOVATION & TECHNOLOGY
                </span>
              </div>

              {/* Main Heading */}
              <div
                className="relative"
                style={{
                  fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
                }}
              >
                <h1
                  id="hero-heading"
                  className="mb-3 text-3xl font-black leading-[1.1] sm:mb-5 sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
                >
                  <span className="block text-white">
                    Digital Solutions for
                  </span>

                  <span className="block text-[#4795fe]">
                    Growing Businesses
                  </span>
                </h1>

                <div
                  aria-hidden="true"
                  className="h-1 w-16 rounded-full bg-[#4795fe] sm:h-1.5 sm:w-20 lg:w-24"
                />
              </div>

              {/* Description */}
              <p
                className="max-w-xs text-sm leading-relaxed text-gray-400 sm:max-w-md sm:text-base lg:max-w-lg lg:text-lg xl:text-xl"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Debox Technology helps businesses strengthen their online
                presence through custom web development, mobile solutions,
                website maintenance, creative design, and digital marketing.
              </p>

              {/* Services List */}
              <ul className="space-y-2.5 pt-1 sm:space-y-3 sm:pt-2 lg:space-y-4 lg:pt-4">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 sm:gap-3"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#4795fe]/20 sm:h-6 sm:w-6">
                      <svg
                        aria-hidden="true"
                        className="h-3 w-3 text-[#4795fe] sm:h-3.5 sm:w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>

                    <span className="text-xs text-gray-300 sm:text-sm lg:text-base">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="flex flex-col gap-3 pt-3 min-[400px]:flex-row sm:gap-4 sm:pt-5 lg:pt-6">
                <Link
                  to="/contact"
                  className="group flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#4795fe] px-5 py-3 text-sm font-bold transition-all hover:bg-[#5fa5ff] hover:shadow-xl hover:shadow-[#4795fe]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4795fe] focus-visible:ring-offset-2 focus-visible:ring-offset-black min-[400px]:w-auto sm:px-7 sm:py-3.5 sm:text-base lg:px-8 lg:py-4 lg:text-lg"
                  style={{
                    fontFamily: "'Orbitron', 'Rajdhani', 'Exo 2', sans-serif",
                  }}
                >
                  Start Your Project

                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right Side: Hero Image */}
            <div className="relative order-1 flex items-center justify-center lg:order-2">
              <div
                className="relative w-full"
                style={{ height: "clamp(220px, 45vw, 600px)" }}
              >
                <div className="relative h-full overflow-hidden rounded-xl lg:rounded-none">
                  <img
                    src="/about/about.png"
                    alt="Digital technology and software solutions"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export default TechWelcomePage;
