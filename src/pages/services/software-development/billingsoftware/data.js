import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield, BarChart, Search } from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "Our mission is to completely eliminate manual human errors and accelerate financial transactions with secure, tax-compliant billing software. We ensure that your invoicing process is fast, accurate, and completely transparent.",
    icon: Target,
    image:
      "https://i.pinimg.com/736x/7e/26/98/7e2698a3b930b4d45b42b69520372412.jpg",
    imageAlt: "Billing Software strategy planning",
  },
  {
    title: "Our Team",
    description:
      "Our specialized fintech developers and data security experts build robust invoicing platforms equipped with advanced payment tracking capabilities. They implement top-tier security measures to safeguard financial records.",
    icon: Users,
    image:
      "https://i.pinimg.com/1200x/ea/92/18/ea9218a91e4b2e3d9c6bef1cfca6d7c1.jpg",
    imageAlt: "Billing Software team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We focus on instant invoice generation, automated tax calculations, and secure data storage options to ensure smooth, uninterrupted financial operations.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/1200x/10/bd/ce/10bdcee5acece5da5ea77a89d61ee653.jpg",
    imageAlt: "Billing Software Content and Strategy",
  },
  {
    title: "Our Growth",
    description:
      "We optimize your cash flow management and transaction transparency, ensuring absolute financial reliability for your business. Accurate and swift billing builds lasting trust with your customer base.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/736x/b8/7c/6c/b87c6c00749512096f2c57b0afa151f9.jpg",
    imageAlt: "Brand growth through Billing Software",
  },
];

export const cardsData = [
  {
    icon: TrendingUp,
    title: "Fast Invoice Generation",
    subtitle: "Create Bills in Seconds",
    description:
      "Generate professional, customized GST/tax invoices and send them instantly via email or WhatsApp.",
    accentColor: "#6d79be",
    features: ["Custom Templates", "Instant Sharing", "Recurring Invoices"],
  },
  {
    icon: Shield,
    title: "Tax & GST Compliance",
    subtitle: "Error-Free Tax Calculation",
    description:
      "Automatically compute CGST, SGST, IGST, or VAT on transactions to stay 100% compliant with tax regulations.",
    accentColor: "#6d79be",
    features: ["Auto Tax Calculation", "GST Reports", "E-Invoicing Ready"],
  },
  {
    icon: Zap,
    title: "Automated Payment Tracking",
    subtitle: "Get Paid Faster",
    description:
      "Track paid, unpaid, and overdue invoices with automated reminder notifications sent to clients.",
    accentColor: "#6d79be",
    features: ["Payment Reminders", "Expense Tracking", "Status Dashboards"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Instant Invoice Creation",
    description: "Design and send professional invoices within a few clicks.",
  },
  {
    icon: "Shield",
    title: "Secure Financial Records",
    description: "Keep all transactions and customer payment histories encrypted and safe.",
  },
  {
    icon: "Code",
    title: "Payment Gateway Link",
    description: "Embed direct payment links inside invoices for instant customer checkout.",
  },
  {
    icon: "Gauge",
    title: "Real-Time Sales Reports",
    description: "Track revenue, pending dues, and tax summaries via clean visual charts.",
  },
  {
    icon: "Users",
    title: "Client & Vendor Directory",
    description: "Maintain comprehensive histories of client purchases and supplier bills.",
  },
  {
    icon: "Check",
    title: "Automated Dues Reminders",
    description: "Send automated alerts for overdue bills to maintain healthy cash flow.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "Basic Invoice Generation",
      "Single User Access",
      "Standard Tax Calculations",
      "Monthly Sales Report",
      "Email Support",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Billing Starter plan selected"),
  },
  {
    name: "Standard",
    price: 19999,
    period: "Monthly",
    icon: Zap,
    features: [
      "All Starter Features Plus...",
      "GST & E-Invoicing Integration",
      "Automated Payment Reminders",
      "Expense & Inventory Billing",
      "Priority Support",
    ],
    popular: true,
    badge: "POPULAR",
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Billing Standard plan selected"),
  },
  {
    name: "Extended",
    price: 29999,
    period: "Monthly",
    icon: Shield,
    features: [
      "All Standard Features Plus...",
      "Multi-Currency & Multi-Branch Billing",
      "Advanced Financial & Tax Analytics",
      "Payment Gateway Integration",
      "Dedicated Technical Account Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Billing Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'Reliable Billing Software Setup'
  },
  subtitle: 'A systematic approach to build fast, secure, and tax-compliant automated billing systems.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Automate My Billing',
  steps: [
    {
      id: 1,
      title: 'Business Profile & Tax Setup',
      icon: Users,
      description: 'Configuring your business details, logo, signatures, and tax/GST slabs.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Client & Product Catalog',
      icon: Search,
      description: 'Importing your customer database and item/service price lists.',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Template Customization',
      icon: Lightbulb,
      description: 'Designing professional invoice layouts suited for your brand identity.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Payment Gateway Integration',
      icon: TrendingUp,
      description: 'Linking online payment methods and automated reminder triggers.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Testing & Calculation Audit',
      icon: BarChart,
      description: 'Verifying tax calculations, discounts, and invoice formatting.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Go-Live & Support',
      icon: Rocket,
      description: 'Launching digital billing with ongoing support and maintenance.',
      date: 'Step 6'
    }
  ]
};
