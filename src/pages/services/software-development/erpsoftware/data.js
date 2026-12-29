import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
"Our mission is to seamlessly integrate and automate core enterprise business processes in real-time through comprehensive ERP software solutions. We provide a single source of truth for your entire organization.",    icon: Target,
    image:
      "https://i.pinimg.com/736x/fd/f8/ad/fdf8ad6c9531b085d0332e42f66d274b.jpg",
    imageAlt: "ERP Software strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our enterprise solution architects and database management experts build unified systems that tightly connect finance, inventory, HR, and operations. Their expertise ensures high data integrity and smooth system synchronization.",
    icon: Users,
    image:
      "https://i.pinimg.com/736x/9f/1b/3c/9f1b3cc7a89f92825b2850ba1f57b33f.jpg",
    imageAlt: "ERP Software team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We analyze deep organizational workflows to deliver a centralized, modular, and scalable enterprise resource planning platform. Implementation is handled systematically to ensure zero disruption to ongoing daily business.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/736x/6c/00/14/6c0014ac8349da5d7762fb7076d63260.jpg",
    imageAlt: "ERP Software strategy",
  },
  {
    title: "Our Growth",
    description:
      "We completely eliminate operational silos, drastically cut down operational expenses, and fuel absolute business scalability and control. Unified data visibility empowers leadership to make faster, highly profitable strategic decisions.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/1200x/93/0d/c1/930dc1ac4570507ca25303a967e0cc2d.jpg",
    imageAlt: "Brand growth through ERP Software",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Inventory & Supply Chain",
    subtitle: "Real-Time Stock Control",
    description:
      "Monitor stock levels, automate reordering, and track materials across warehouses seamlessly.",
    accentColor: "#6d79be",
    features: ["Stock Tracking", "Warehouse Management", "Vendor Tracking"],
  },
  {
    icon: Shield,
    title: "Financial Management",
    subtitle: "Complete Ledger Control",
    description:
      "Manage accounts payable/receivable, general ledger, and multi-currency financial reporting in one place.",
    accentColor: "#6d79be",
    features: ["General Ledger", "Expense Tracking", "Financial Auditing"],
  },
  {
    icon: Zap,
    title: "Cross-Department Sync",
    subtitle: "Unified Business Operations",
    description:
      "Connect production, sales, procurement, and HR to eliminate data silos and accelerate decision-making.",
    accentColor: "#6d79be",
    features: ["Departmental Workflow", "Real-Time Sync", "Centralized Data"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Centralized Resource Control",
    description: "Manage all business assets and operations from a single dashboard.",
  },
  {
    icon: "Shield",
    title: "Enterprise Data Security",
    description: "Strict permission-based data access to protect sensitive corporate assets.",
  },
  {
    icon: "Code",
    title: "Seamless Module Integration",
    description: "Connect manufacturing, sales, inventory, and finance without friction.",
  },
  {
    icon: "Gauge",
    title: "Advanced Business Analytics",
    description: "Generate deep operational reports to forecast growth and bottlenecks.",
  },
  {
    icon: "Users",
    title: "Multi-User Access Control",
    description: "Assign specific roles and permissions to different department teams.",
  },
  {
    icon: "Check",
    title: "Automated Supply Triggers",
    description: "Trigger automated purchases and alerts when inventory runs low.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "Core Inventory & Stock Management",
      "Basic Financial Ledger",
      "Single Warehouse Support",
      "Monthly Operational Report",
      "Email Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("ERP Starter plan selected"),
  },
  {
    name: "Standard",
    price: 19999,
    period: "Monthly",
    icon: Zap,
    features: [
      "All Starter Features Plus...",
      "Multi-Warehouse & Supply Chain Tracking",
      "Purchase & Sales Order Automation",
      "Advanced Financial Statements",
      "Priority Support",
    ],
    popular: true,
    badge: "POPULAR",
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("ERP Standard plan selected"),
  },
  {
    name: "Extended",
    price: 29999,
    period: "Monthly",
    icon: Shield,
    features: [
      "All Standard Features Plus...",
      "Full Manufacturing & Production Planning",
      "Custom Enterprise Business Intelligence",
      "Multi-Company Financial Consolidations",
      "Dedicated Technical Project Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("ERP Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Reliable ERP Implementation'
  },
  subtitle: 'An end-to-end integration process to unify and automate your core business operations in real-time.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Deploy My ERP System',
  steps: [
    {
      id: 1,
      title: 'Workflow & Process Audit',
      icon: Users,
      description: 'Mapping out your manufacturing, supply chain, and accounting workflows.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Module Customization',
      icon: Search,
      description: 'Configuring inventory, financial ledgers, and procurement modules.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Data Migration',
      icon: Lightbulb,
      description: 'Safely migrating legacy business data into the new ERP structure.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Departmental Integration',
      icon: TrendingUp,
      description: 'Connecting sales, production, and warehouse teams into a single system.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'System Stress Testing',
      icon: BarChart,
      description: 'Validating data accuracy, transaction speeds, and user permission limits.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Enterprise Go-Live & Scaling',
      icon: Rocket,
      description: 'Full organizational rollout with round-the-clock technical monitoring.',
      date: 'Step 6'
    }
  ]
};
