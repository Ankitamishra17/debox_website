import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "Our mission is to transform innovative mobile concepts into engaging, feature-rich cross-platform and native applications. We aim to place your business services directly into the palms of your customers.",
    icon: Target,
    image:
      "https://i.pinimg.com/736x/a1/8e/e3/a18ee3ea8682352cebe4adc08ebd1eac.jpg",
    imageAlt: "App Development strategy planning",
  },
  {
    title: "Our Team",
    description:
"Our full-stack mobile developers, creative UI/UX designers, and dedicated project managers work collaboratively to deliver end-to-end mobile solutions. They ensure smooth communication and timely delivery of every project milestone.",
    icon: Users,
    image:
      "https://i.pinimg.com/736x/4e/ea/32/4eea322e5983813bc73cd3e5827eafdc.jpg",
    imageAlt: "App Development team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We follow a strict user-centric design and agile development lifecycle, prioritizing lightning-fast loading speeds and interactive user journeys. Regular iterations and usability testing ensure the final app matches your exact vision.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/736x/3c/f6/f5/3cf6f59c8294f723b34f357b77238ba8.jpg",
    imageAlt: "App Development Content strategy",
  },
  {
    title: "Our Growth",
    description:
"We position your brand firmly at your customers' fingertips, fostering continuous daily engagement and digital brand expansion. A powerful mobile app acts as a permanent channel for customer retention and long-term revenue generation.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/1200x/8e/e2/4f/8ee24f184faf6e003bad128fd6869c11.jpg",
    imageAlt: "Brand growth through App Development",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Cross-Platform UI/UX",
    subtitle: "Engaging & Responsive",
    description:
      "Design and develop intuitive mobile interfaces that deliver seamless user experiences across all screen sizes.",
    accentColor: "#6d79be",
    features: ["Responsive Design", "Intuitive Navigation", "High Performance"],
  },
  {
    icon: Shield,
    title: "Secure App Architecture",
    subtitle: "Safe & Protected",
    description:
      "Protect user data and application endpoints with advanced encryption, secure APIs, and compliance standards.",
    accentColor: "#6d79be",
    features: ["Data Encryption", "Secure API Calls", "Vulnerability Protection"],
  },
  {
    icon: Zap,
    title: "Backend & API Integration",
    subtitle: "Connected & Dynamic",
    description:
      "Connect your mobile application with robust cloud backends, real-time databases, and third-party services.",
    accentColor: "#6d79be",
    features: ["Cloud Integration", "Real-Time Sync", "Push Notifications"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "High-Speed Performance",
    description: "Optimized codebase to ensure lightning-fast loading speeds and smooth interactions.",
  },
  {
    icon: "Shield",
    title: "Secure Data Storage",
    description: "Advanced security protocols to safeguard user credentials and private information.",
  },
  {
    icon: "Code",
    title: "Scalable Architecture",
    description: "Built to handle growing user traffic and future feature expansions effortlessly.",
  },
  {
    icon: "Gauge",
    title: "Real-Time Analytics",
    description: "Track user engagement, app crashes, and usage metrics through built-in analytics.",
  },
  {
    icon: "Users",
    title: "User-Centric Design",
    description: "Engaging UI/UX layouts tailored to provide maximum retention and usability.",
  },
  {
    icon: "Check",
    title: "App Store Deployment",
    description: "Complete assistance in publishing and maintaining apps on Google Play and Apple App Store.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "Basic App Maintenance & Updates",
      "Bug Fixing & Crash Resolution",
      "Weekly Repository Backups",
      "Basic Performance Check",
      "Email Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("App Starter plan selected"),
  },
  {
    name: "Standard",
    price: 19999,
    period: "Monthly",
    icon: Zap,
    features: [
      "All Starter Features Plus...",
      "Bi-Weekly Feature Enhancements",
      "API & Database Optimization",
      "Push Notification Campaign Support",
      "Priority Support",
    ],
    popular: true,
    badge: "POPULAR",
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("App Standard plan selected"),
  },
  {
    name: "Extended",
    price: 29999,
    period: "Monthly",
    icon: Shield,
    features: [
      "All Standard Features Plus...",
      "24/7 Application Monitoring",
      "Advanced Security Audits",
      "Cross-Platform Scalability Optimization",
      "Dedicated Technical Project Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("App Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'ios Development'
  },
  subtitle: 'Transforming innovative ideas into feature-rich, cross-platform, and native mobile apps.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Start My App Project',
  steps: [
    {
      id: 1,
      title: 'Requirement & Scope Analysis',
      icon: Users,
      description: 'We analyze your app concept, target audience, and feature requirements.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'UI/UX Wireframing',
      icon: Search,
      description: 'Designing intuitive wireframes and user interface layouts for your mobile app.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'ios Development',
      icon: Lightbulb,
      description: 'Writing clean code and integrating frontend interfaces with robust backend APIs.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Quality Assurance Testing',
      icon: TrendingUp,
      description: 'Rigorous device testing to eliminate bugs, crashes, and performance issues.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'App Store Submission',
      icon: BarChart,
      description: 'Preparing assets and publishing your app on Google Play and Apple App Store.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Ongoing Support & Scaling',
      icon: Rocket,
      description: 'Providing continuous updates, feature additions, and performance monitoring.',
      date: 'Step 6'
    }
  ]
};
