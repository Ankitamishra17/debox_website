import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield,BarChart,Search} from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "Our primary mission is to engage your ideal target audience across Facebook and Instagram using visually compelling, creative, and high-converting Meta Ads. We aim to transform passive social media scrollers into active.",
    icon: Target,
    image:
     "https://i.pinimg.com/736x/78/da/f2/78daf23ed88e3846e6885f9d4680d821.jpg",
    imageAlt: "Meta Ads Planning",
  },
  {
    title: "Our Team",
    description:
      "Our expert social media marketers, creative designers, and ad strategists work hand in hand to design eye-catching visual creatives. They craft tailored messaging that resonates deeply with specific demographic segments.",
    icon: Users,
    image:
      "https://i.pinimg.com/736x/3c/87/4e/3c874e2e8d3c1803066e4e4b4a308394.jpg  ",
    imageAlt: "Meta Ads team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We utilize advanced audience targeting tools, extensive A/B testing, and continuous creative optimization to maximize engagement and lower customer acquisition costs. Every campaign is closely monitored.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/736x/53/e4/de/53e4defa970fcba494f0208c5eb9c757.jpg",
    imageAlt: "Strategic planning and innovation for Meta Ads",
  },
  {
    title: "Our Growth",
    description:
      "We scale online sales and build robust brand loyalty by establishing a powerful, recognizable social media presence. Our strategic campaigns foster continuous customer acquisition and long-term business expansion.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/1200x/31/3d/b5/313db5299dc1fcd438c1f1439238ef6d.jpg",
    imageAlt: "Growth journey of Debox Technology",
  },
];


export const cardsData = [
  {
    icon: TrendingUp,
    title: "Targeted Meta Advertising",
    subtitle: "Reach Your Ideal Audience",
    description:
      "Reach the right customers on Facebook and Instagram with highly targeted campaigns designed around your business goals.",
    accentColor: "#6d79be",
    features: ["Audience Targeting",
"Custom Ad Campaigns",
"Performance Tracking"],
  },
  {
    icon: Shield,
    title: "Lead Generation Ads",
    subtitle: "Turn Clicks Into Leads",
    description:
      "Generate high-quality leads through engaging Meta ad campaigns that connect your business with potential customers.",
    accentColor: "#6d79be",
    features: ["Lead Form Campaigns",
"Retargeting Strategies",
"Conversion Optimization"],
  },
  {
    icon: Zap,
    title: "Social Media Advertising",
    subtitle: "Grow Your Brand Faster",
    description:
      "Build brand awareness and drive more engagement with creative Facebook and Instagram advertising campaigns.",
    accentColor: "#6d79be",
    features: ["Creative Ad Designs",
"Engagement Campaigns",
"Campaign Monitoring"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "High-Performance Meta Advertising",
    description:
      "Create powerful ad campaigns across Facebook and Instagram designed to increase reach, engagement, leads, and conversions.",
  },
  {
    icon: "Shield",
    title: "Advanced Audience Targeting",
    description:
      "Reach the right customers with strategic audience segmentation, custom audiences, lookalikes, and interest-based targeting.",
  },
  {
    icon: "Code",
    title: "Creative Ad Optimization",
    description:
      "Develop and optimize scroll-stopping ad creatives, copy, and formats to improve engagement and campaign performance.",
  },
  {
    icon: "Gauge",
    title: "Smart Campaign Automation",
    description:
      "Leverage Meta's AI-powered tools and automated optimization to improve ad delivery, targeting, and conversion performance.",
  },
  {
    icon: "Users",
    title: "Scalable Advertising Strategy",
    description:
      "Build campaigns that scale with your business — from initial testing and validation to larger budgets and broader audiences.",
  },
  {
    icon: "Check",
    title: "Transparent Performance Reporting",
    description:
      "Track key metrics including reach, CTR, CPC, leads, conversions, and ROAS with clear and actionable campaign reports.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
  "Facebook & Instagram Ad Setup",
"Basic Audience Targeting",
"Ad Copywriting & Creative Setup",
"Campaign Monitoring",
"Monthly Performance Report",
"Email Support",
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


"Targeted Facebook & Instagram Campaigns",
"Custom Audience & Interest Targeting",
"Retargeting Campaign Setup",
"A/B Ad Creative Testing",
"Performance Optimization",
"Monthly Strategy Consultation",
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

"Advanced Campaign Optimization",
"Facebook & Instagram Retargeting",
"Conversion-Focused Campaign Management",
"Creative Performance Analysis",
"Custom Audience Strategy",
"Dedicated Account Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Reliable Meta Ads'
  },
  subtitle: 'Strategic steps to build, target, and scale high-engagement campaigns on Facebook and Instagram.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Start Your Growth Journey',
  steps: [
    {
      id: 1,
      title: 'Precise Audience Targeting',
      icon: Users,
      description:
        'Reach your ideal customers using demographics, interests, behaviors, location, and online activity.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Facebook & Instagram Ads',
      icon: Search,
      description:
        'Promote your business across Facebook and Instagram with engaging campaigns designed to reach potential customers.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: ' Engaging Ad Creatives',
      icon: Lightbulb,
      description:
        'Create attention-grabbing images, videos, carousels, and ad copy that connect with your target audience.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Retargeting Campaigns',
      icon: TrendingUp,
      description:
        'Reconnect with people who have visited your website, interacted with your content, or shown interest in your business.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Performance Tracking & Reporting',
      icon: BarChart,
      description:
        'Monitor impressions, clicks, engagement, leads, conversions, and other important campaign metrics.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Campaign Optimization',
      icon: Rocket,
      description:
        'Analyze campaign performance and continuously optimize audiences, creatives, placements, and budgets.',
      date: 'Step 6'
    }
  ]
};


