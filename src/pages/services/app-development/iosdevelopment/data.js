import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "Our mission is to deliver seamless, lightning-fast, and premium iOS applications designed exclusively to provide superior experiences for Apple device users. We focus on turning your app concept into a polished, high-end digital product.",
    icon: Target,
    image:
      "https://i.pinimg.com/1200x/a3/81/a5/a381a5f8157bcb0c8eab7fc9ae764ac1.jpg",
    imageAlt: "ios Development strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our expert Swift developers and creative UI/UX designers craft intuitive, visually stunning mobile interfaces for iPhones and iPads. They ensure the application runs smoothly and meets the high-standard expectations of Apple consumers.",
    icon: Users,
    image:
      "https://i.pinimg.com/736x/18/0d/70/180d70d2abd5204d37ba0c29cf9bf643.jpg",
    imageAlt: "ios Development team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We strictly adhere to Apple’s comprehensive design guidelines and best coding practices to guarantee smooth navigation and optimal performance. Every feature is thoroughly tested across various iOS devices for flawless execution.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/1200x/4b/d0/2d/4bd02d6d040ff3c77eaaf27cac6c6b02.jpg",
    imageAlt: "ios Development Content strategy",
  },
  {
    title: "Our Growth",
    description:
      "We elevate your brand credibility within the premium Apple ecosystem, driving higher user retention rates and valuable market reach. A stellar iOS app presence opens doors to high-value demographics and long-term business success.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/1200x/37/9d/4c/379d4cfef969f688c81f502684364711.jpg",
    imageAlt: "Brand growth through ios Development",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Native iOS UI/UX",
    subtitle: "Tailored for Apple Ecosystem",
    description:
      "Craft sleek, high-performance interfaces adhering strictly to Apple's Human Interface Guidelines.",
    accentColor: "#6d79be",
    features: ["Swift & SwiftUI", "Apple Design Standards", "Fluid Animations"],
  },
  {
    icon: Shield,
    title: "Strict App Store Security",
    subtitle: "Safe & Compliant",
    description:
      "Build iOS apps meeting Apple's stringent privacy rules, secure data encryption, and keychain storage.",
    accentColor: "#6d79be",
    features: ["Keychain Storage", "Privacy Compliance", "Secure Authentication"],
  },
  {
    icon: Zap,
    title: "Apple Ecosystem Integration",
    subtitle: "Seamless Connectivity",
    description:
      "Integrate native iOS capabilities like iCloud, Apple Pay, Siri shortcuts, and device notifications.",
    accentColor: "#6d79be",
    features: ["Apple Pay Sync", "iCloud Integration", "Widget Support"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Optimized Swift Code",
    description: "Built with modern Swift and SwiftUI for maximum speed on iPhones and iPads.",
  },
  {
    icon: "Shield",
    title: "Apple Privacy Standards",
    description: "Ensures complete data protection and compliance with App Store guidelines.",
  },
  {
    icon: "Code",
    title: "Native Frameworks Support",
    description: "Utilizes advanced iOS native features for peak performance and battery efficiency.",
  },
  {
    icon: "Gauge",
    title: "Crashlytics & Diagnostics",
    description: "Real-time monitoring of app stability and performance across iOS devices.",
  },
  {
    icon: "Users",
    title: "Premium User Experience",
    description: "Delivers the polished look and feel expected by Apple device users.",
  },
  {
    icon: "Check",
    title: "App Store Connect Ready",
    description: "Complete configuration for TestFlight beta testing and final App Store rollout.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "iOS App Maintenance & Bug Fixes",
      "Swift Code Optimization",
      "Weekly Repository Backups",
      "Basic Performance Review",
      "Email Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("iOS Starter plan selected"),
  },
  {
    name: "Standard",
    price: 19999,
    period: "Monthly",
    icon: Zap,
    features: [
      "All Starter Features Plus...",
      "iOS OS Compatibility Updates",
      "API & CloudKit Integration Support",
      "TestFlight Beta Management",
      "Priority Support",
    ],
    popular: true,
    badge: "POPULAR",
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("iOS Standard plan selected"),
  },
  {
    name: "Extended",
    price: 29999,
    period: "Monthly",
    icon: Shield,
    features: [
      "All Standard Features Plus...",
      "Advanced Security & Keychain Audits",
      "Custom Apple Ecosystem Integrations",
      "App Store Optimization (ASO)",
      "Dedicated iOS Technical Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("iOS Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'iOS App Development'
  },
  subtitle: 'A step-by-step roadmap to design, build, and launch high-performance apps for Apple devices.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Build My iOS App',
  steps: [
    {
      id: 1,
      title: 'iOS Strategy & Planning',
      icon: Users,
      description: 'Defining app features and aligning with Apple Human Interface Guidelines.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'UI/UX Design for iOS',
      icon: Search,
      description: 'Creating sleek SwiftUI layouts optimized for iPhones and iPads.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Swift Development',
      icon: Lightbulb,
      description: 'Writing native Swift code and connecting backend APIs securely.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'TestFlight Beta Testing',
      icon: TrendingUp,
      description: 'Distributing builds via TestFlight to track bugs and gather user feedback.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'App Store Review Prep',
      icon: BarChart,
      description: 'Ensuring 100% compliance with Apple guidelines for smooth approval.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Launch & iOS Scaling',
      icon: Rocket,
      description: 'Publishing to the App Store with ongoing maintenance and OS updates.',
      date: 'Step 6'
    }
  ]
};
