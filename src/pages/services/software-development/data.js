import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "At Debox Technology, our mission is to engineer secure, scalable, and high-performance custom software solutions that streamline complex enterprise operations.",
    icon: Target,
    image:
"https://i.pinimg.com/1200x/02/9d/02/029d02aa6fe7518a149c3588a393b88d.jpg",
    imageAlt: "Software Development strategy planning",
  },
  {
    title: "Our Team",
    description:
"Our experienced software architects, backend and frontend developers, and meticulous QA engineers build stable applications from scratch. Their technical expertise ensures seamless integration and high system reliability.",
    icon: Users,
    image:
    "https://i.pinimg.com/736x/53/18/0a/53180ae978a30b4b501c9ab7762bc74a.jpg",
    imageAlt: "Software Development team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We implement rigorous agile development methodologies, guiding projects seamlessly from initial requirement analysis and system architecture design. This includes continuous testing.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/736x/40/9c/0f/409c0f650599559a67f5441884f1094d.jpg",
    imageAlt: "Software Development making process",
  },
  {
    title: "Our Growth",
    description:
      "We empower businesses to modernize their legacy operations, improve internal efficiency, and achieve long-term technological scalability. Our scalable software foundations provide a competitive edge for continuous market expansion.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/1200x/29/1c/30/291c302c1c968991b5950d1f7ea7c1a9.jpg",
    imageAlt: "Business growth through Software Development",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Custom Software Architecture",
    subtitle: "Scalable & High-Performing",
    description:
      "Design and engineering of robust, scalable software solutions built to handle complex business logic and high user loads smoothly.",
    accentColor: "#6d79be",
    features: ["System Architecture", "Scalable Codebase", "Performance Tuning"],
  },
  {
    icon: Shield,
    title: "Secure Code & Quality Assurance",
    subtitle: "Reliable & Bug-Free",
    description:
      "Protect your applications with rigorous automated testing, code reviews, and enterprise-grade security protocols.",
    accentColor: "#6d79be",
    features: ["Automated Testing", "Vulnerability Audits", "Secure Deployment"],
  },
  {
    icon: Zap,
    title: "Full-Stack Development & Support",
    subtitle: "End-to-End Solutions",
    description:
      "Comprehensive development from frontend interfaces to backend databases, accompanied by ongoing maintenance and technical enhancements.",
    accentColor: "#6d79be",
    features: ["Full-Stack Engineering", "API Integration", "Continuous Support"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "High-Performance Engineering",
    description:
      "Regular code optimization and architecture tuning to maintain fast execution speeds and smooth application functionality.",
  },
  {
    icon: "Shield",
    title: "Secure & Protected Codebase",
    description:
      "Advanced security measures, vulnerability audits, and encryption to safeguard your software and user data.",
  },
  {
    icon: "Code",
    title: "Regular Framework Updates",
    description:
      "Timely updates to software libraries, frameworks, and backend dependencies to avoid compatibility and security issues.",
  },
  {
    icon: "Gauge",
    title: "System Performance Monitoring",
    description:
      "Ongoing tracking of application health, server uptime, API response times, and system resource performance.",
  },
  {
    icon: "Users",
    title: "Dedicated Development Support",
    description:
      "Reliable engineering assistance and code troubleshooting whenever your product needs maintenance or scaling.",
  },
  {
    icon: "Check",
    title: "Version Control & Backups",
    description:
      "Automated backups and rigorous version control tracking to ensure your software repository is always secure and recoverable.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "Monthly Codebase Updates",
      "Basic Bug Tracking & Fixes",
      "Weekly Repository Backups",
      "Basic Performance Check",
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
      "Bi-Weekly Feature Enhancements",
      "Advanced Code Security Audits",
      "API & Database Optimization",
      "Priority Engineering Support",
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
      "24/7 Application Monitoring",
      "Daily Automated Backups & Version Control",
      "Advanced Scalability Optimization",
      "Dedicated Technical Project Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Custom Software Solutions'
  },
  subtitle: 'A comprehensive development lifecycle from initial requirement analysis to secure deployment.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Maintain My Website',
  steps: [
    {
      id: 1,
      title: 'Website Audit',
      icon: Users,
      description:
        'We analyze your software application’s source code architecture, performance bottlenecks, and technical setup.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Security Updates',
      icon: Search,
      description:
        'Implementing software security patches, dependency upgrades, and fixing codebase vulnerabilities.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'System Optimization',
      icon: Lightbulb,
      description:
        'Improving execution speed, database query efficiency, and overall software functionality.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Backup Setup',
      icon: TrendingUp,
      description:
        'Configuring automated version control and database backups to prevent data loss.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Monitoring & Testing',
      icon: BarChart,
      description:
        'Continuous application monitoring and automated testing to ensure uptime and performance stability.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Ongoing Support',
      icon: Rocket,
      description:
        'Providing continuous software engineering support and regular feature improvements.',
      date: 'Step 6'
    }
  ]
};
