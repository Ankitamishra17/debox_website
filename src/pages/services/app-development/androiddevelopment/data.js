import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "Our mission is to significantly expand your mobile footprint by developing robust, user-friendly, and high-performance Android applications. We ensure your services are accessible to a massive global audience across diverse devices.",
    icon: Target,
    image:
      "https://i.pinimg.com/736x/da/7a/67/da7a67f59eda616c5027dfb0035268c4.jpg",
    imageAlt: "Android Development strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our skilled Android engineers and mobile strategists combine deep technical knowledge with creative UI execution to build feature-rich apps. They ensure maximum compatibility and stability across a wide array of hardware specifications.",
    icon: Users,
    image:
      "https://i.pinimg.com/1200x/1f/53/73/1f5373c99cdddf3045a12fc8b62ad870.jpg",
    imageAlt: "Android Development team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We combine responsive layout designs with optimized backend integrations to guarantee reliable, lag-free performance across all screen sizes. Continuous testing and user feedback loops are integrated throughout the development cycle.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/736x/38/44/0c/38440ce4961830925b2410f7181eac43.jpg",
    imageAlt: "Android Development Content",
  },
  {
    title: "Our Growth",
    description:
      "We help you capture a broader, diverse global audience and drive mobile-first business growth efficiently. Our reliable Android solutions reinforce customer loyalty and open new streams of digital revenue.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/736x/d2/b0/15/d2b015ce1f8a50b2c0889c0dcf08bca0.jpg",
    imageAlt: "Brand growth through Android Development",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Native Android Engineering",
    subtitle: "Built with Kotlin & Jetpack",
    description:
      "Develop high-performance, modern Android applications utilizing Kotlin and Jetpack Compose.",
    accentColor: "#6d79be",
    features: ["Jetpack Compose", "Kotlin Powered", "Material Design"],
  },
  {
    icon: Shield,
    title: "Robust Security & Permissions",
    subtitle: "Safe User Experience",
    description:
      "Implement strict runtime permission models, secure local storage, and robust data encryption.",
    accentColor: "#6d79be",
    features: ["Runtime Permissions", "Encrypted Storage", "Secure Networking"],
  },
  {
    icon: Zap,
    title: "Google Ecosystem & Services",
    subtitle: "Powerful Integration",
    description:
      "Integrate Google Play Services, Firebase Cloud Messaging, Maps, and location tracking effortlessly.",
    accentColor: "#6d79be",
    features: ["Firebase Integration", "Google Maps API", "Push Notifications"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Modern Kotlin Architecture",
    description: "Built using clean Kotlin standards for fast execution across diverse Android devices.",
  },
  {
    icon: "Shield",
    title: "Google Play Compliance",
    description: "Adheres completely to Google Play Console security and privacy policies.",
  },
  {
    icon: "Code",
    title: "Multi-Device Compatibility",
    description: "Optimized UI layouts to run smoothly on various screen sizes, foldables, and tablets.",
  },
  {
    icon: "Gauge",
    title: "Firebase Analytics & Crashlytics",
    description: "Track user engagement and resolve errors swiftly with real-time tracking tools.",
  },
  {
    icon: "Users",
    title: "Material Design Standards",
    description: "Immersive and responsive interfaces designed with Material You guidelines.",
  },
  {
    icon: "Check",
    title: "Google Play Console Ready",
    description: "Complete management of internal testing, alpha/beta tracks, and final store release.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "Android App Maintenance & Fixes",
      "Kotlin Code Optimization",
      "Weekly Repository Backups",
      "Basic Performance Check",
      "Email Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Android Starter plan selected"),
  },
  {
    name: "Standard",
    price: 19999,
    period: "Monthly",
    icon: Zap,
    features: [
      "All Starter Features Plus...",
      "Android OS Version Updates",
      "Firebase & API Integration Support",
      "Google Play Testing Track Management",
      "Priority Support",
    ],
    popular: true,
    badge: "POPULAR",
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Android Standard plan selected"),
  },
  {
    name: "Extended",
    price: 29999,
    period: "Monthly",
    icon: Shield,
    features: [
      "All Standard Features Plus...",
      "Advanced Security & Permission Audits",
      "Custom Google Services Integration",
      "Google Play Store Optimization (ASO)",
      "Dedicated Android Technical Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Android Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Android App Development'
  },
  subtitle: 'A seamless development process to engineer robust and user-friendly Android applications.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Build My Android App',
  steps: [
    {
      id: 1,
      title: 'Android Strategy & Scope',
      icon: Users,
      description: 'Defining app requirements and device compatibility matrices.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Material UI/UX Design',
      icon: Search,
      description: 'Designing responsive layouts matching Material Design guidelines.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Kotlin & Backend Coding',
      icon: Lightbulb,
      description: 'Building the app using Kotlin/Jetpack Compose and connecting APIs.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Alpha/Beta Play Testing',
      icon: TrendingUp,
      description: 'Conducting closed and open testing tracks via Google Play Console.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Play Console Compliance Check',
      icon: BarChart,
      description: 'Ensuring safety, privacy policy, and target API level compliance.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Launch & Android Scaling',
      icon: Rocket,
      description: 'Publishing to Google Play Store with ongoing support and updates.',
      date: 'Step 6'
    }
  ]
};
