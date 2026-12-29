import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "At Debox Technology, our mission is to drive high-intent customer traffic and maximize ROI through precision-targeted Google Ads campaigns tailored to your business goals.",
    icon: Target,
    image:
     "https://i.pinimg.com/736x/ec/99/36/ec9936835601db7a49c9aa170a1dd788.jpg", 
    imageAlt:"Google Ads"
  },
  {
    title: "Our Team",
    description:
      "Our certified Google Ads specialists, copywriters, and PPC strategists collaborate to optimize your ad spend and scale your customer acquisition.",
    icon: Users,
    image:
      "https://i.pinimg.com/1200x/22/19/11/221911e521f752260dfa32c2665c7258.jpg",
    imageAlt: "Google Ads Development Team",
  },
  {
    title: "Our Approach",
    description:
      "We follow a data-driven approach involving rigorous keyword research, compelling ad copywriting, and continuous performance optimization.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/736x/8b/08/cd/8b08cd25281ccf9b52714774bf66a317.jpg",
    imageAlt: "Our Approach on Google Ads",
  },
  {
    title: "Our Growth",
    description:
      "We help businesses achieve rapid market expansion and sustainable revenue growth by turning search intent into measurable conversions.",
    icon: Rocket,
    image:
    "https://i.pinimg.com/736x/3c/d7/5a/3cd75a2eea3d208f13e478cdd3b6881a.jpg",
    imageAlt: "Business growth through Google Ads ",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Google Search Ads",
    subtitle: "Reach Customers When They Search",
    description:
    " Drive targeted traffic to your website by placing your business in front of customers actively searching for your products or services",
    accentColor: "#6d79be",
    features: ["High-Intent Keywords",
"Targeted Ad Campaigns",
"Conversion Tracking"],
  },
  {
    icon: Shield,
    title: "Google Display Ads",
    subtitle: "Build Brand Visibility",
    description:
      "Reach potential customers across Google's Display Network with visually engaging ads designed to increase awareness and bring more visitors to your business.",
    accentColor: "#6d79be",
    features: ["Audience Targeting",
"Eye-Catching Ad Creatives",
"Remarketing Campaigns"],
  },
  {
    icon: Zap,
    title: "Google Ads Optimization",
    subtitle: "Maximize Your Ad Performance",
    description:
      "Improve campaign performance through continuous monitoring, keyword optimization, and data-driven strategies that help make your advertising budget more effective.",
    accentColor: "#6d79be",
    features: ["Campaign Monitoring",
"Keyword Optimization",
"Performance Tracking"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Targeted Advertising",

    description:"Reach the right audience with highly targeted Google Ads campaigns based on keywords, location, interests, and search intent.",
  },
  {
    icon: "Shield",
    title: "High-Quality Traffic",
    description:
      "Drive relevant visitors to your website who are actively searching for your products or services.",
  },
  {
    icon: "Code",
    title: "Budget-Friendly Campaigns",
    description:
      "Control your advertising budget with flexible bidding strategies designed to make every ad spend count.",
  },
  {
    icon: "Gauge",
    title: "SEO-Optimized Structure",
    description:
      "Built with search engine-friendly architecture for better rankings.",
  },
  {
    icon: "Users",
    title: "Performance Tracking",
    description:
      "Monitor clicks, impressions, conversions, and other key metrics to understand how your campaigns perform.",
  },
  {
    icon: "Check",
    title: "Keyword Optimization",
    description:
      "Identify and optimize high-performing keywords to improve ad visibility and attract more potential customers.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
     "Basic Google Ads Setup & Management",
      "Single Campaign Focus (Search or Display)",
      "Monthly Performance Report",
      "Ad Copywriting",
      "Email Support"
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Starter plan selected"),
  },
  {
    name: "Standard",
    price: 19999,
    period: "Monthly",
    icon: Zap,
    features: [
    "All Starter Features Plus...",
      "Local Services or E-commerce Shopping Ads",
      "Landing Page Audit & Recommendations",
      "Negative Keyword List Management",
      "Priority Email & Chat Support"
    ],
    popular: true,
    badge: "POPULAR",
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Standard plan selected"),
  },
  {
    name: "Extended",
    price: 29999,
    period: "Monthly",
    icon: Shield,
    features: [
    "All Standard Features Plus...",
      "Full-Funnel Lead Generation Strategy",
      "Custom Landing Page Design Support",
      "Competitor Ad Monitoring & Outranking",
      "Weekly Performance Sync & Strategy Calls"
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'High-Intent Google Ads'
  },
  subtitle: 'A data-driven process to design, target, and launch high-converting Google Ads campaigns.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Build My Website',
  steps: [
    {
      id: 1,
      title: 'Define Your Goals',
      icon: Users,
      description:
        'Set clear objectives such as increasing website traffic, generating leads, or boosting sales',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Identify Your Target Audience',
      icon: Search,
      description:
        'Understand who your ideal customers are, including their needs, interests, and search behavior.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Research Keywords',
      icon: Lightbulb,
      description:
        'Choose relevant, high-intent keywords that connect your business with potential customers.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Create Compelling Ads',
      icon: TrendingUp,
      description:
        'Write engaging ad copy with strong headlines and calls-to-action that encourage users to click.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Set Your Budget & Launch',
      icon: BarChart,
      description:
        'Choose your bidding strategy, daily budget, locations, and campaign settings before going live.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Monitor & Optimize',
      icon: Rocket,
      description:
        'Track performance, analyze results, and continuously optimize keywords, ads, and bids for better performance.',
      date: 'Step 6'
    }
  ]
};
