import type { NavItem, Feature, Testimonial, FAQ } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/#features" },
  { label: "Benefits", href: "/#benefits" },
  { label: "Contact", href: "/contact" },
];

export const FEATURES: Feature[] = [
  {
    icon: "Monitor",
    title: "POS Billing",
    description:
      "Lightning-fast point-of-sale billing with intuitive touch interface and instant receipt generation.",
  },
  {
    icon: "ClipboardList",
    title: "Order Management",
    description:
      "Manage dine-in, takeaway, and delivery orders from one unified dashboard seamlessly.",
  },
  {
    icon: "Package",
    title: "Inventory Tracking",
    description:
      "Real-time stock tracking, low-stock alerts, and automated purchase order generation.",
  },
  {
    icon: "BarChart3",
    title: "Sales Analytics",
    description:
      "Deep business insights with sales trends, peak hours, and top-selling item reports.",
  },
  {
    icon: "FileText",
    title: "GST Billing",
    description:
      "Fully compliant GST billing with automatic tax calculation and government-ready reports.",
  },
  {
    icon: "Users",
    title: "Customer Management",
    description:
      "Build customer profiles, loyalty points, and personalized offers to increase retention.",
  },
  {
    icon: "UserCheck",
    title: "Multi-User Access",
    description:
      "Role-based access control for owners, managers, cashiers, and kitchen staff.",
  },
  {
    icon: "Cloud",
    title: "Cloud Backup",
    description:
      "Automatic encrypted cloud backup ensures your data is always safe and accessible anywhere.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rajesh Kumar",
    role: "Owner",
    restaurant: "Spice Garden Restaurant",
    content:
      "Denura has completely transformed how we manage our restaurant. Billing time reduced by 60% and our staff loves the simple interface. Best investment we made this year.",
    rating: 5,
    avatar: "RK",
  },
  {
    name: "Priya Sharma",
    role: "Manager",
    restaurant: "The Café Corner",
    content:
      "The GST billing feature alone saves us hours every month. The reports are crystal clear and we always know exactly how our business is performing.",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "Mohammed Zafar",
    role: "Owner",
    restaurant: "Zafar's Cloud Kitchen",
    content:
      "Running multiple cloud kitchen brands from one platform is a game changer. The inventory tracking and order management work flawlessly even during peak hours.",
    rating: 5,
    avatar: "MZ",
  },
];

export const FAQS: FAQ[] = [
  {
    question: "Is it suitable for small restaurants?",
    answer:
      "Absolutely. Denura is designed to scale from a single-outlet small restaurant to multi-branch food courts. Our pricing plans are flexible to fit any business size, and the simple interface means even a small team can get started quickly.",
  },
  {
    question: "Does it support GST billing?",
    answer:
      "Yes. Denura is fully GST-compliant with automatic tax calculation, GSTIN management, HSN code support, and one-click GST report generation for filing returns. We stay updated with all regulatory changes.",
  },
  {
    question: "Can multiple staff members use it simultaneously?",
    answer:
      "Yes. Denura supports unlimited staff accounts with role-based access control. You can assign different permissions to owners, managers, cashiers, and kitchen staff — all working at the same time.",
  },
  {
    question: "Is training required to use Denura?",
    answer:
      "Minimal training is needed. The interface is designed to be intuitive for restaurant staff. We provide onboarding sessions, video tutorials, and 24/7 support to make sure your team is confident from day one.",
  },
  {
    question: "Is my data safe and backed up?",
    answer:
      "Your data is encrypted and automatically backed up to the cloud in real-time. We use enterprise-grade security with multiple redundancies to ensure zero data loss, even if your local device fails.",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Receive Order",
    description: "Customer places order at table, counter, or online delivery platform.",
    icon: "ShoppingCart",
  },
  {
    step: "02",
    title: "Generate Bill",
    description: "Instant GST-compliant bill creation with multiple payment modes.",
    icon: "Receipt",
  },
  {
    step: "03",
    title: "Track Inventory",
    description: "Automatic stock deduction and real-time inventory updates.",
    icon: "Package",
  },
  {
    step: "04",
    title: "Analyze Revenue",
    description: "View daily reports, trends, and actionable business insights.",
    icon: "TrendingUp",
  },
];

export const BENEFITS = [
  {
    icon: "Clock",
    title: "Save Time",
    description: "Automate repetitive billing tasks and reduce table turnaround time by up to 40%.",
  },
  {
    icon: "ShieldCheck",
    title: "Reduce Billing Errors",
    description: "Eliminate manual calculation mistakes with smart automated billing.",
  },
  {
    icon: "Zap",
    title: "Increase Efficiency",
    description: "Streamline kitchen-to-counter communication and order flow.",
  },
  {
    icon: "LineChart",
    title: "Better Business Insights",
    description: "Make data-driven decisions with real-time analytics and reports.",
  },
  {
    icon: "Rocket",
    title: "Faster Service",
    description: "Serve more customers in less time with an optimized workflow.",
  },
];
