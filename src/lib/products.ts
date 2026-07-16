export interface Product {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  badgeColor?: string;
  iconBg: string;
  icon: string;
  features: string[];
  category: "windows" | "office" | "bundles";
  popular?: boolean;
}

export const products: Product[] = [
  {
    id: "win11-home",
    name: "Windows 11 Home",
    subtitle: "The friendly neighborhood OS",
    description:
      "All the essentials for your daily grind. Snap layouts, virtual desktops, widgets, and that satisfying dark mode you've been craving. Perfect for home users who want things to just work.",
    price: 29.99,
    originalPrice: 139.00,
    badge: "Best Seller",
    badgeColor: "coral",
    iconBg: "#38BDF8",
    icon: " Monitor",
    features: [
      "Genuine retail license key",
      "1 PC — lifetime activation",
      "Instant digital delivery",
      "Free Windows updates",
      "BitLocker encryption",
      "Snap Layouts & virtual desktops",
    ],
    category: "windows",
    popular: true,
  },
  {
    id: "win11-pro",
    name: "Windows 11 Pro",
    subtitle: "For people who mean business (literally)",
    description:
      "Everything in Home, plus Hyper-V, Remote Desktop, Group Policy, and BitLocker with USB key. Because sometimes you need to encrypt a drive while looking professional on a Zoom call.",
    price: 39.99,
    originalPrice: 199.99,
    badge: "Pro Move",
    badgeColor: "teal",
    iconBg: "#4ECDC4",
    icon: " Laptop",
    features: [
      "Genuine retail license key",
      "1 PC — lifetime activation",
      "Instant digital delivery",
      "Remote Desktop host",
      "Hyper-V virtualization",
      "Group Policy Management",
      "BitLocker with USB key",
      "Azure AD join",
    ],
    category: "windows",
  },
  {
    id: "office-2024-home",
    name: "Office 2024 Home",
    subtitle: "Word, Excel, PowerPoint — the holy trinity",
    description:
      "The classic Office apps you know and tolerate. One-time purchase, no subscription guilt. Includes Word, Excel, and PowerPoint. Great for students, families, and people who still use Clip Art unironically.",
    price: 34.99,
    originalPrice: 149.99,
    badge: "No Subscription",
    badgeColor: "lime",
    iconBg: "#FF6B6B",
    icon: " FileText",
    features: [
      "Word, Excel, PowerPoint",
      "1 PC or Mac — lifetime license",
      "One-time purchase, forever yours",
      "Classic desktop apps (not web)",
      "Includes security updates",
      "No monthly subscription",
    ],
    category: "office",
  },
  {
    id: "office-2024-pro",
    name: "Office 2024 Pro",
    subtitle: "Because \"just Word\" doesn't cut it",
    description:
      "The whole shebang — Word, Excel, PowerPoint, Outlook, Access, and Publisher. For power users, small businesses, and anyone who's ever said \"I need all of them.\"",
    price: 49.99,
    originalPrice: 249.99,
    badge: "All-in-One",
    badgeColor: "lavender",
    iconBg: "#A78BFA",
    icon: " Briefcase",
    features: [
      "Word, Excel, PowerPoint, Outlook",
      "Plus Access & Publisher",
      "1 PC — lifetime license",
      "One-time purchase",
      "Professional email with Outlook",
      "Advanced Excel features",
      "Desktop apps (not subscription)",
    ],
    category: "office",
    popular: true,
  },
  {
    id: "m365-family",
    name: "Microsoft 365 Family",
    subtitle: "Share the love (and the subscription)",
    description:
      "6 people, 6 devices each, 1 shared guilt-free subscription. Premium Office apps, 1TB OneDrive per person, and advanced security. Because family that shares cloud storage together, stays together.",
    price: 59.99,
    originalPrice: 99.99,
    badge: "Shared Joy",
    badgeColor: "sunshine",
    iconBg: "#FFE66D",
    icon: " Users",
    features: [
      "Up to 6 people",
      "Premium Office apps (Word, Excel, etc.)",
      "1TB OneDrive per person (6TB total!)",
      "Works on PC, Mac, tablet, phone",
      "Advanced security & ad-free Outlook",
      "Always up-to-date apps",
    ],
    category: "bundles",
  },
  {
    id: "ultimate-bundle",
    name: "The Ultimate Bundle",
    subtitle: "Windows + Office = you're covered",
    description:
      "Windows 11 Pro + Office 2024 Pro in one neat package. It's like buying a house and furniture at the same time — except way cheaper and you don't have to assemble anything.",
    price: 69.99,
    originalPrice: 449.99,
    badge: "84% OFF",
    badgeColor: "orange",
    iconBg: "#FB923C",
    icon: " Package",
    features: [
      "Windows 11 Pro (lifetime key)",
      "Office 2024 Pro (lifetime key)",
      "2 genuine license keys",
      "Save over $380 vs retail",
      "Instant digital delivery",
      "The \"I came prepared\" package",
    ],
    category: "bundles",
    popular: true,
  },
];

export interface FAQ {
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    question: "Are these keys actually legit?",
    answer:
      "100% genuine retail license keys. We source directly from authorized Microsoft distributors. No grey market, no sketchy business. Each key activates officially through Microsoft's servers — the same way you'd get one from Best Buy, just without the parking lot.",
  },
  {
    question: "How fast will I get my key?",
    answer:
      "Lightning fast. As soon as your payment clears on our payment platform, you'll receive your license key via email and on your order page. We're talking minutes, not business days. Go make a coffee, come back, and it's there.",
  },
  {
    question: "What if the key doesn't work?",
    answer:
      "Then we fix it. Simple as that. If your key has any activation issues, contact our support team and we'll replace it or refund you — no hoops to jump through. We stand behind every key we sell.",
  },
  {
    question: "Can I transfer the license to another PC?",
    answer:
      "For retail keys (which is what we sell), yes! You can deactivate from one PC and activate on another. Microsoft allows this for genuine retail licenses. OEM keys don't allow this — which is exactly why we don't sell OEM keys.",
  },
  {
    question: "Will I get updates from Microsoft?",
    answer:
      "Absolutely. These are full retail licenses, which means you get every Windows update, security patch, and feature update directly from Microsoft. Your PC will be as up-to-date as anyone who paid full retail price.",
  },
  {
    question: "Why are your prices so much lower than retail?",
    answer:
      "We buy in bulk from authorized distributors, we don't have physical stores, and we pass the savings to you. No middlemen, no retail markups, no fancy packaging. Just the key you need at a price that makes sense.",
  },
];

export const trustStats = [
  { value: "50K+", label: "Happy Customers", icon: " Heart" },
  { value: "99.7%", label: "Activation Success", icon: " CheckCircle" },
  { value: "< 5 min", label: "Average Delivery", icon: " Zap" },
  { value: "24/7", label: "Support Available", icon: " Headphones" },
];