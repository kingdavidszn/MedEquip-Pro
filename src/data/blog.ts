export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export const blogCategories = [
  "All",
  "Equipment Updates",
  "Healthcare Trends",
  "Maintenance Tips",
  "Industry News",
  "Product Guides"
];

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "5 Key Considerations When Selecting Patient Monitoring Systems",
    excerpt: "Learn the essential factors to evaluate when choosing patient monitoring equipment for your healthcare facility.",
    content: "Patient monitoring systems are critical for providing quality care...",
    author: "Dr. Emmanuel Okonkwo",
    date: "2024-11-15",
    category: "Product Guides",
    image: "/src/assets/5 Key Considerations When Selecting Patient Monitoring Systems.jpg",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "The Future of Medical Imaging in West Africa",
    excerpt: "Exploring emerging trends and technologies shaping diagnostic imaging across the region.",
    content: "Medical imaging technology continues to advance rapidly...",
    author: "Eng. Sarah Adebayo",
    date: "2024-11-10",
    category: "Healthcare Trends",
    image: "/src/assets/The Future of Medical Imaging in West Africa.jpg",
    readTime: "7 min read"
  },
  {
    id: 3,
    title: "Preventive Maintenance: Extending Equipment Lifespan",
    excerpt: "Best practices for maintaining medical equipment to ensure optimal performance and longevity.",
    content: "Regular preventive maintenance is essential for medical equipment...",
    author: "Eng. Michael Adeyemi",
    date: "2024-11-05",
    category: "Maintenance Tips",
    image: "/src/assets/Extending Equipment Lifespan.jpg",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "New ISO Standards for Medical Devices: What You Need to Know",
    excerpt: "Understanding recent updates to ISO 13485 and their impact on medical equipment procurement.",
    content: "The medical device industry operates under strict regulatory standards...",
    author: "Dr. Fatima Diallo",
    date: "2024-10-28",
    category: "Industry News",
    image: "/src/assets/What You Need to Know.jpg",
    readTime: "8 min read"
  },
  {
    id: 5,
    title: "Introducing Our Latest Diagnostic Equipment Range",
    excerpt: "Discover the newest additions to our product portfolio, featuring advanced diagnostic capabilities.",
    content: "We're excited to announce the arrival of our latest diagnostic equipment...",
    author: "Mr. David Mensah",
    date: "2024-10-20",
    category: "Equipment Updates",
    image: "/src/assets/Diagnostic Equipment.jpg",
    readTime: "4 min read"
  },
  {
    id: 6,
    title: "Training Healthcare Staff on New Medical Technology",
    excerpt: "How proper training ensures successful equipment adoption and improved patient outcomes.",
    content: "The implementation of new medical technology is only as effective as the training...",
    author: "Mrs. Grace Osei",
    date: "2024-10-12",
    category: "Product Guides",
    image: "/src/assets/Training Healthcare Staff.jpg",
    readTime: "6 min read"
  }
];
