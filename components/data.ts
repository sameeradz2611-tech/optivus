export type Industry = { title: string; text: string; icon: string };
export type Technology = { title: string; image: string; tags: [string, string] };
export type Step = { title: string; text: string; image: string };
export type BlogPost = { title: string; excerpt: string; image: string; tags: [string, string]; href: string };
export type Testimonial = { quote: string; name: string; designation: string; avatar: string; rating: number };

export const industries: Industry[] = [
  { title: "Healthcare Industry", text: "AI diagnostics, patient management, and predictive health analytics.", icon: "/images/icons/health-care.svg" },
  { title: "Retail Business", text: "Art logistics, supply chain automation, and real-time inventory.", icon: "/images/icons/retail.svg" },
  { title: "Education Industry", text: "Personalized learning tools, adaptive assessments, and virtual tutoring.", icon: "/images/icons/education.svg" },
  { title: "Finance Management", text: "Renewable energy grids, emission monitoring, and sustainable resources.", icon: "/images/icons/finance.svg" },
];

export const technologies: Technology[] = [
  { title: "Predictive Analytics Engine", image: "/images/services/services-9.avif", tags: ["AI", "Technology"] },
  { title: "Cloud AI Integration", image: "/images/services/services-10.avif", tags: ["AI", "Technology"] },
  { title: "Optivus AI Assistant", image: "/images/services/services-11.avif", tags: ["AI", "Technology"] },
  { title: "Cloud Computing", image: "/images/services/services-12.avif", tags: ["IoT", "Mobile Dev"] },
];

export const steps: Step[] = [
  { title: "Book a free meeting with our expert", text: "We begin by understanding your business challenges and objectives. Our team collaborates with you to identify areas where AI can make the most impact, ensuring tailored solutions for your needs.", image: "/images/faq/faq-1.avif" },
  { title: "Develop a customized AI strategy", text: "Based on the insights gathered, we design a tailored AI strategy that aligns with your business goals. This includes selecting the right technologies and defining implementation roadmaps.", image: "/images/faq/faq-2.avif" },
  { title: "Automate your workflow with AI tools", text: "Based on the insights gathered, we design a tailored AI strategy that aligns with your business goals. This includes selecting the right technologies and defining implementation roadmaps.", image: "/images/faq/faq-3.webp" },
  { title: "Scale and evolve your AI strategy", text: "Based on the insights gathered, we design a tailored AI strategy that aligns with your business goals. This includes selecting the right technologies and defining implementation roadmaps.", image: "/images/faq/faq-4.webp" },
];

export const testimonials: Testimonial[] = [
  { quote: "Optivus transformed our data analysis process with their AI tools. We're now making smarter decisions faster than ever before! Their face detection technology improved our security systems beyond expectations. The accuracy and reliability are unmatched.", name: "Ronald Richards", designation: "Project Manager", avatar: "/images/review/cody.avif", rating: 5 },
  { quote: "The team at Optivus delivered beyond our expectations. Their AI recommendation engine boosted our conversions significantly. We were impressed with their approach to integrating AI into our customer journey. The results were immediate and measurable.", name: "Leslie Alexander", designation: "Head of Marketing", avatar: "/images/review/guy.avif", rating: 4 },
  { quote: "Partnering with Optivus was a game changer for our logistics. AI-driven predictions helped us cut delivery delays by 40%.", name: "Floyd Miles", designation: "Logistics Coordinator", avatar: "/images/review/james.avif", rating: 5 },
];

export const posts: BlogPost[] = [
  { title: "AI for Startups: Cost-Effective Tools to Accelerate Growth", excerpt: "Exploring the intersection of AI and environmental real-world applications.", image: "/images/blog/data.avif", tags: ["AI", "Marketing"], href: "/blog/post-1" },
  { title: "Machine Learning Trends to Watch in 2026", excerpt: "Discover the latest advancements and predictions in machine learning for the coming year.", image: "/images/blog/machine.avif", tags: ["Machine Learning", "Data Science"], href: "/blog/post-2" },
  { title: "The Future of Tech: How AI is Shaping Tomorrow's Innovations", excerpt: "A look at how artificial intelligence is transforming industries and daily life.", image: "/images/blog/technology.avif", tags: ["Innovation", "AI"], href: "/blog/post-3" },
];

export const faqs = [
  ["What industries does Optivus serve?", "Optivus serves healthcare, finance, e-commerce, manufacturing, and technology sectors, providing tailored AI solutions for each industry's specific needs."],
  ["What is Optivus, and what does the company do?", "Optivus is an AI-powered technology company that develops smart automation and data intelligence tools for businesses."],
  ["How can I get started with Optivus solutions?", "You can schedule a free demo or consultation through our website to explore the best solutions for your business needs."],
  ["What makes Optivus' AI solutions unique?", "Our AI is trained on industry-specific data and continually learns from user behavior, providing highly personalized and accurate insights."],
  ["Do you provide ongoing support after implementation?", "Yes, we offer 24/7 customer support, regular updates, and dedicated account managers to ensure long-term success."],
] as const;
