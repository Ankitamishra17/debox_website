import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "At Debox Technology, our mission is to create visually compelling designs that communicate brand stories effectively. We craft creative graphics that build strong brand identity and leave a lasting impression.",
    icon: Target,
    image:
    "https://i.pinimg.com/736x/27/ca/45/27ca45f13e94733cabd51ad21a8c27fc.jpg",
    imageAlt: "Graphic design brainstorming session",
  },
  {
    title: "Our Team",
    description:
      "Our creative team of graphic designers, brand strategists, and visual artists collaborate to deliver stunning and meaningful designs tailored to your business goals.",
    icon: Users,
    image:
      "https://i.pinimg.com/1200x/cb/bd/06/cbbd063097626b96d4c2f094130fe661.jpg",
    imageAlt: "Creative design team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We follow a research-driven creative process — understanding your brand, audience, and industry before transforming ideas into impactful visual designs.",
    icon: Lightbulb,
    image:
"https://i.pinimg.com/1200x/4e/e6/37/4ee6377327ed15f7bdd33332c46bae0a.jpg",
    imageAlt: "Design planning and creative process",
  },
  {
    title: "Our Growth",
    description:
      "From startups to established brands, we help businesses grow through consistent branding, high-quality visuals, and creative campaigns that capture attention.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/1200x/01/40/8b/01408be1a4476f1a3109f48e56cfdba9.jpg",
    imageAlt: "Brand growth through creative design",
  },
];


export const cardsData = [
  {
    icon: TrendingUp,
    title: "Custom Software Development",
    subtitle: "Software Built Around Your Business",
    description:
      "We develop tailored software solutions designed to streamline business operations, improve productivity, and meet your unique business requirements.",
    accentColor: "#6d79be",
    features: ["Custom Software Solutions", "Business Automation", "Scalable Applications"],
  },
  {
    icon: Shield,
    title: "Web & Application Development",
    subtitle: "Powerful Digital Experiences",
    description:
      "We build responsive web applications and feature-rich platforms that deliver seamless user experiences across devices.",
    accentColor: "#6d79be",
    features: ["Web Application Development", "Frontend & Backend Development", "API Integration"],
  },
  {
    icon: Zap,
    title: "Software Maintenance & Integration",
    subtitle: "Reliable & Connected Systems",
    description:
      "We provide software maintenance, system upgrades, and third-party integrations to keep your applications secure, efficient, and up to date.",
    accentColor: "#6d79be",
    features: ["Software Maintenance", "Third-Party Integration", "Performance Optimization"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Tailored Software Solutions",
    description:
      "Custom-built software designed around your business goals, workflows, and operational needs.",
  },
  {
    icon: "Shield",
    title: "Secure & Reliable Development",
    description:
      "We follow development best practices to build secure, stable, and dependable software applications.",
  },
  {
    icon: "Code",
    title: "Modern Technology Stack",
    description:
      "Leverage modern programming languages, frameworks, and tools to build powerful digital solutions.",
  },
  {
    icon: "Gauge",
    title: "Scalable Architecture",
    description:
      "Flexible software architecture that supports business growth and evolving technical requirements.",
  },
  {
    icon: "Users",
    title: "Client-Centric Approach",
    description:
      "We collaborate closely with you throughout the development process to deliver software that matches your expectations.",
  },
  {
    icon: "Check",
    title: "Quality Testing & Support",
    description:
      "Thorough software testing, bug fixing, and ongoing technical support for smooth application performance.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "Basic Custom Software Development",
      "Essential Features & Functionality",
      "Responsive User Interface",
      "Basic API Integration",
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
      "Advanced Software Functionality",
      "Database Integration",
      "Third-Party API Integration",
      "Performance Optimization",
      "Priority Technical Support",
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
      "Advanced Custom Software Solutions",
      "Complex Workflow Automation",
      "Advanced Security Implementation",
      "Comprehensive Testing & Deployment",
      "Dedicated Development Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Software Success'
  },
  subtitle: 'Our structured development process to build reliable, scalable, and business-focused software solutions',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Start Your Software Project',
  steps: [
    {
      id: 1,
      title: 'Understanding Your Requirements',
      icon: Users,
      description:
        'We understand your business objectives, challenges, workflows, and technical requirements to define the right software solution.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Research & Project Planning',
      icon: Search,
      description:
        'Our team analyzes your requirements, researches suitable technologies, and creates a clear development roadmap.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'UI/UX Design & Development',
      icon: Lightbulb,
      description:
        'We design user-friendly interfaces and develop powerful software features using modern technologies.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Testing & Quality Assurance',
      icon: TrendingUp,
      description:
        'We test every major feature, identify issues, and optimize performance to ensure reliable software functionality.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Deployment & Launch',
      icon: BarChart,
      description:
        'We deploy your software application and ensure everything works smoothly in the production environment.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Maintenance & Technical Support',
      icon: Rocket,
      description:
        'We provide ongoing maintenance, updates, troubleshooting, and technical assistance as your business grows.',
      date: 'Step 6'
    }
  ]
};
