import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "Our mission is to automate complex workforce management, payroll processing, and attendance tracking efficiently using modern HRMS solutions. We aim to remove administrative burdens from your human resources.",
    icon: Target,
    image:
      "https://i.pinimg.com/736x/93/65/33/936533148811291f0eb96f9c16cf564d.jpg",
    imageAlt: "HRMS Development strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our enterprise software developers and compliance experts build secure, error-free, and legally compliant human resource management systems. They ensure data privacy and system accuracy across all modules.",
    icon: Users,
    image:
      "https://i.pinimg.com/736x/63/e2/5c/63e25c44d1d2a65365cdb8feda017737.jpg",
    imageAlt: "HRMS Development team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We map out intricate HR workflows and condense them into simplified, automated modules designed for seamless employee lifecycle management. From onboarding to exit management, every process is digitized and transparent.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/736x/18/2f/33/182f3312a0b9e0923f07614cbf67c651.jpg",
    imageAlt: "HRMS Development Content strategy",
  },
  {
    title: "Our Growth",
    description:
      "We significantly reduce administrative overhead costs and enhance overall employee satisfaction levels. This operational clarity lets your organization focus entirely on core business expansion and strategic talent management.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/736x/45/eb/02/45eb0211bd394ed07249c4586d27304d.jpg",
    imageAlt: "Brand growth through HRMS Development",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Attendance & Leave Management",
    subtitle: "Track Time Effortlessly",
    description:
      "Automate attendance tracking, shift scheduling, and leave approvals to reduce manual errors and save time.",
    accentColor: "#6d79be",
    features: ["Biometric Sync", "Leave Policies", "Shift Rosters"],
  },
  {
    icon: Shield,
    title: "Payroll & Compliance",
    subtitle: "Accurate & Timely Salaries",
    description:
      "Streamline salary processing, tax deductions, and statutory compliance with automated payroll calculations.",
    accentColor: "#6d79be",
    features: ["Tax Calculation", "Payslip Generation", "Compliance Sync"],
  },
  {
    icon: Zap,
    title: "Employee Self-Service",
    subtitle: "Empower Your Workforce",
    description:
      "Give employees direct access to download payslips, apply for leaves, and update personal details securely.",
    accentColor: "#6d79be",
    features: ["Mobile App Access", "Document Vault", "Profile Management"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Streamlined Onboarding",
    description: "Digitize document collection and orientation for new hires smoothly.",
  },
  {
    icon: "Shield",
    title: "Secure Data Vault",
    description: "Protect sensitive employee records with role-based access control.",
  },
  {
    icon: "Code",
    title: "Biometric Integration",
    description: "Connect seamlessly with fingerprint and facial recognition attendance devices.",
  },
  {
    icon: "Gauge",
    title: "Real-Time HR Analytics",
    description: "Monitor employee turnover, attendance trends, and department efficiency.",
  },
  {
    icon: "Users",
    title: "Performance & Appraisals",
    description: "Conduct structured reviews, goal setting, and feedback management.",
  },
  {
    icon: "Check",
    title: "Automated Payroll Runs",
    description: "Process multi-department salaries with zero calculation errors.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "Core HR & Employee Database",
      "Basic Attendance & Leave Tracking",
      "Manual Payroll Processing",
      "Monthly Attendance Report",
      "Email Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("HRMS Starter plan selected"),
  },
  {
    name: "Standard",
    price: 19999,
    period: "Monthly",
    icon: Zap,
    features: [
      "All Starter Features Plus...",
      "Automated Payroll & Tax Calculation",
      "Employee Self-Service Portal",
      "Biometric Device Integration",
      "Priority Support",
    ],
    popular: true,
    badge: "POPULAR",
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("HRMS Standard plan selected"),
  },
  {
    name: "Extended",
    price: 29999,
    period: "Monthly",
    icon: Shield,
    features: [
      "All Standard Features Plus...",
      "Advanced Performance Appraisals",
      "Custom HR Analytics Dashboards",
      "Multi-Branch Employee Management",
      "Dedicated Technical Account Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("HRMS Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Reliable HRMS Implementation'
  },
  subtitle: 'A streamlined framework to automate payroll, attendance, and workforce management efficiently.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Optimize My HR Operations',
  steps: [
    {
      id: 1,
      title: 'Company & Policy Audit',
      icon: Users,
      description: 'We analyze your company policies, leave rules, and salary structures.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Database Setup',
      icon: Search,
      description: 'Importing employee records and configuring department hierarchies.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Attendance & Payroll Sync',
      icon: Lightbulb,
      description: 'Setting up biometric devices, shift timings, and automated salary rules.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Employee Portal Config',
      icon: TrendingUp,
      description: 'Deploying the self-service app and document management vault.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Testing & Payroll Dry Run',
      icon: BarChart,
      description: 'Running a test payroll cycle to verify calculations and system stability.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Launch & Ongoing Support',
      icon: Rocket,
      description: 'Full rollout across the organization with continuous technical backing.',
      date: 'Step 6'
    }
  ]
};
