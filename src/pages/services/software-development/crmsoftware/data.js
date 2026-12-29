import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
"Our mission is to streamline sales pipelines and fundamentally strengthen customer relationships through intelligent, automated CRM software solutions. We help you organize customer data to deliver personalized service at scale.",    icon: Target,
    image:
      "https://i.pinimg.com/736x/fa/7f/7b/fa7f7b355a8a1cd940e282671f3f6cfc.jpg",
    imageAlt: "CRM Development strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our specialized software developers and business analysts design intuitive user dashboards and powerful workflow automation tools. They focus on creating systems that require minimal training while offering maximum operational utility.",
    icon: Users,
    image:
      "https://i.pinimg.com/736x/6e/ba/87/6eba8716013c59853fb9e9a5afb50de3.jpg",
    imageAlt: "CRM Development team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We integrate lead tracking, customer support ticketing, and deep analytics into a centralized, easy-to-use platform. This eliminates operational friction and ensures that no potential sales lead slips through the cracks.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/1200x/52/b3/ba/52b3ba14721f6ec5c3b7c8758ee1d2ab.jpg",
    imageAlt: "CRM Development Content strategy",
  },
  {
    title: "Our Growth",
    description:
"We drastically boost sales conversion rates and improve client retention figures, driving predictable and highly scalable business revenue. Enhanced customer insights lead to smarter marketing decisions and overall enterprise growth.",    icon: Rocket,
    image:
     " https://i.pinimg.com/1200x/cd/15/e8/cd15e8f4e3caae35bb8a8b5b5e171156.jpg",
    imageAlt: "Brand growth through CRM Development",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Lead Management & Tracking",
    subtitle: "Streamline Your Pipeline",
    description:
      "Capture, track, and nurture leads seamlessly through every stage of your sales funnel to maximize conversion rates.",
    accentColor: "#6d79be",
    features: ["Pipeline Visualization", "Lead Scoring", "Automated Routing"],
  },
  {
    icon: Shield,
    title: "Customer Data Security",
    subtitle: "Safe & Compliant Storage",
    description:
      "Protect sensitive customer information with enterprise-grade data security, role-based access controls, and compliance features.",
    accentColor: "#6d79be",
    features: ["Role-Based Access", "Data Encryption", "Secure Cloud Storage"],
  },
  {
    icon: Zap,
    title: "Workflow Automation",
    subtitle: "Save Time & Scale",
    description:
      "Automate repetitive tasks, follow-up emails, and internal notifications so your team can focus on closing deals.",
    accentColor: "#6d79be",
    features: ["Email Automation", "Task Triggers", "Integrations Support"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Streamlined Lead Conversion",
    description:
      "Accelerate your sales pipeline by capturing and converting high-potential leads efficiently.",
  },
  {
    icon: "Shield",
    title: "Secure Data Management",
    description:
      "Protect your customer database with advanced security, privacy controls, and role-based permissions.",
  },
  {
    icon: "Code",
    title: "Seamless Integrations",
    description:
      "Connect your CRM effortlessly with your existing tools, email platforms, and third-party applications.",
  },
  {
    icon: "Gauge",
    title: "Advanced Pipeline Analytics",
    description:
      "Monitor sales performance, conversion metrics, and team productivity with real-time dashboards.",
  },
  {
    icon: "Users",
    title: "Enhanced Customer Relationships",
    description:
      "Deliver personalized customer experiences and maintain comprehensive communication history in one place.",
  },
  {
    icon: "Check",
    title: "Automated Workflows",
    description:
      "Eliminate manual tasks with automated follow-ups, task assignments, and internal notifications.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "Basic Contact & Lead Management",
      "Single Pipeline View",
      "Task & Activity Tracking",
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
      "All Starter Features Plus...",
      "Advanced Sales Pipeline Automation",
      "Custom Lead Scoring & Routing",
      "Third-Party App Integrations",
      "Priority Support",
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
      "Enterprise Data Security & Encryption",
      "Advanced Custom Analytics & Dashboards",
      "Multi-Department User Permissions",
      "Dedicated Technical Account Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'CRM Implementation Success'
  },
  subtitle: 'A strategic implementation process to streamline sales pipelines and strengthen customer relationships.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Optimize My CRM',
  steps: [
    {
      id: 1,
      title: 'Brand & Audience Analysis',
      icon: Users,
      description:
        'We understand your sales workflows, team structure, and customer journey before configuring your CRM.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Content Strategy & Planning',
      icon: Search,
      description:
        'Designing a custom data pipeline and migration calendar aligned with your business targets.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Creative Content Production',
      icon: Lightbulb,
      description:
        'Setting up tailored contact fields, deal stages, and automated email templates for your team.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Campaign Execution',
      icon: TrendingUp,
      description:
        'Launching automated workflows and lead routing to maximize conversions and response time.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Performance Monitoring',
      icon: BarChart,
      description:
        'Tracking sales metrics and pipeline analytics to optimize conversion rates and team productivity.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Scaling & Growth',
      icon: Rocket,
      description:
        'Continuous system expansion to handle more leads, deeper integrations, and higher sales volume.',
      date: 'Step 6'
    }
  ]
};
