import { Target, Users, Lightbulb, Code, Rocket, Zap, TrendingUp, Shield,BarChart,Search} from 'lucide-react';

export const aboutData = [
  {
    title: "Our Mission",
    description:
      "Our mission is to spark real-time conversations and amplify your brand visibility through strategic, highly engaging Twitter advertising campaigns. We help your business connect directly with fast-moving industry trends.",
    icon: Target,
    image:
      "https://i.pinimg.com/736x/99/19/e4/9919e480519c2f31e34f95f9548b3d9b.jpg",
    imageAlt: "Debox Technology team planning Twitter Ads",
  },
  {
    title: "Our Team",
    description:
      "Our dynamic digital marketers, trend analysts, and content creators collaborate to produce timely, punchy, and conversational ad content. They ensure your brand message cuts through the noise and captures immediate audience attention.",
    icon: Users,
    image:
      "https://i.pinimg.com/736x/61/0e/7e/610e7ef59d00e2d413987e8720caa0ad.jpg",
    imageAlt: "Twitter Ads team collaboration",
  },
  {
    title: "Our Approach",
    description:
      "We focus on precise interest-based targeting, trend-jacking, and optimized bidding models to drive high-impact engagement. Our campaigns are structured to encourage direct user interaction, retweets, and organic amplification.",
    icon: Lightbulb,
    image:
      "https://i.pinimg.com/736x/16/9c/e4/169ce4745fc536247f4e34a9b6a75a1c.jpg",
    imageAlt: "Strategic planning and innovation for Twitter Ads",
  },
  {
    title: "Our Growth",
    description:
      "We accelerate brand awareness and community-driven engagement, ensuring your business stays competitive and relevant in fast-paced digital landscapes. This increased visibility translates into steady website traffic and expanded market reach.",
    icon: Rocket,
    image:
      "https://i.pinimg.com/1200x/f0/4e/18/f04e18dfbf214ed4ff1e9204d926ed81.jpg",
    imageAlt: "Growth journey for Twitter Ads",
  },
];


export const cardsData = [
  {
    icon: TrendingUp,
    title: "X Campaign Strategy",
    subtitle: "Ride Real-Time Trends",
    description:
      "Tap into live conversations and viral culture. We position your brand right at the center of active topics to maximize real-time engagement and clicks.",
    accentColor: "#6d79be",
    features: ["Trend Targeting", "Hashtag Strategy", "Real-Time Engagement"],
  },
  {
    icon: Shield,
    title: "Verified Authority",
    subtitle: "Build Instant Trust",
    description:
      "Strengthen your brand’s credibility on X through authority-building content, targeted follower growth campaigns, and proactive community management.",
    accentColor: "#6d79be",
    features: ["Follower Growth", "Community Management", "Credibility Boosting"],
  },
  {
    icon: Zap,
    title: "Viral Ad Creatives",
    subtitle: "Spark Conversations",
    description:
      "Capture timelines with compelling text, high-impact media, and punchy promotional tweets designed to get retweeted, liked, and acted upon.",
    accentColor: "#6d79be",
    features: ["Promoted Tweets", "Media & Poll Ads", "High-CTR Copywriting"],
  },
];

export const keypointsData = [
  {
    icon: "Zap",
    title: "Real-Time Trend Targeting",
    description:
      "Capitalize on live conversations and viral topics to drive instant engagement and visibility on X.",
  },
  {
    icon: "Shield",
    title: "Brand Authority & Trust",
    description:
      "Build verified brand credibility and foster authentic community connections through targeted campaign strategies.",
  },
  {
    icon: "Code",
    title: "Smart Timeline Automation",
    description:
      "Leverage precise audience targeting and algorithmic optimization to deliver your promoted tweets to the right users.",
  },
  {
    icon: "Gauge",
    title: "Scalable Engagement Metrics",
    description:
      "From niche product launches to broad brand campaigns, scale your presence seamlessly as your audience grows.",
  },
  {
    icon: "Users",
    title: "Dedicated Campaign Managers",
    description:
      "Our X advertising experts monitor timelines, optimize bids, and refine messaging around the clock.",
  },
  {
    icon: "Check",
    title: "Actionable ROI & Analytics",
    description:
      "Clear, transparent metrics tracking impressions, retweets, click-through rates, and conversion impact.",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 9999,
    period: "Monthly",
    icon: Code,
    features: [
      "X Ads Account & Campaign Setup",
      "Basic Audience Targeting",
      "Promoted Post Setup",
      "Ad Copywriting & Creative Support",
      "Campaign Monitoring",
      "Monthly Performance Report",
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
      "Advanced Campaign Optimization",
      "Website Conversion Campaigns",
      "Retargeting Campaign Strategy",
      "Advanced Audience Targeting",
      "Creative & Engagement Analysis",
      "Dedicated Account Support",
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
      "Full-Funnel X Advertising Strategy",
      "Real-Time Trend & Hashtag Campaigning",
      "Multi-Format Ad Creatives (Text, Polls & Video)",
      "A/B Testing & Custom Audiences",
      "Weekly Performance Sync & Strategy Calls",
      "Dedicated Senior Account Manager",
    ],
    popular: false,
    buttonText: "GET STARTED",
    onButtonClick: () => console.log("Extended plan selected"),
  },
];

export const taxiServiceData = {
  title: {
    beforeHighlight: 'Steps to',
    highlight: 'X Ad Campaign Growth'
  },
  subtitle: 'A structured approach to spark real-time conversations and maximize brand reach on Twitter.',
  primaryColor: '#4795fe',
  secondaryColor: '#ffffff',
  ctaText: 'Start Your Growth Journey',
  steps: [
    {
      id: 1,
      title: 'Define Your Advertising Goals',
      icon: Users,
      description:
        'Start by identifying what you want to achieve through Twitter Ads. Whether your goal is to increase brand awareness, drive website traffic, generate leads, or promote a product, we align your advertising strategy with your business objectives and target audience.',
      date: 'Step 1'
    },
    {
      id: 2,
      title: 'Understand Your Target Audience',
      icon: Search,
      description:
        'We analyze your ideal customers, their interests, online behavior, and the topics they engage with on Twitter. This helps us create a focused audience strategy so your ads reach people who are more likely to connect with your brand',
      date: 'Step 2'
    },
    {
      id: 3,
      title: 'Create Engaging Ad Content',
      icon: Lightbulb,
      description:
        'Our team develops clear and engaging ad creatives that match your brand identity. From compelling copy and visuals to strong calls-to-action, every element is designed to capture attention and encourage users to interact with your campaign.',
      date: 'Step 3'
    },
    {
      id: 4,
      title: 'Launch Targeted Campaigns',
      icon: TrendingUp,
      description:
        'Once the strategy and creatives are ready, we launch your Twitter Ads campaign with carefully selected targeting options. We focus on reaching relevant audiences while maintaining the right budget and campaign objectives.',
      date: 'Step 4'
    },
    {
      id: 5,
      title: 'Monitor & Optimize Performance',
      icon: BarChart,
      description:
        'After the campaign goes live, we continuously monitor important performance metrics such as impressions, engagement, clicks, and conversions. Based on the results, we refine targeting, content, and budget allocation to improve campaign performance.',
      date: 'Step 5'
    },
    {
      id: 6,
      title: 'Analyze Results & Grow',
      icon: Rocket,
      description:
        'At the end of each campaign, we review the performance data and identify what worked best. These insights help us improve future Twitter campaigns, build stronger audience engagement, and support your business long-term digital growth',
      date: 'Step 6'
    }
  ]
};
