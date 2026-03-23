/* ================================================================
   projects-data.js
   ================================================================
   HOW TO ADD A NEW PROJECT:
   1. Copy one of the objects below (from { to the closing },)
   2. Paste it at the END of the array (before the last ] )
   3. Fill in your details
   4. Save the file — done! The page renders it automatically.

   REQUIRED FIELDS:  id, title, category, emoji, description,
                     problem, solution, tech[], year, status
   OPTIONAL FIELDS:  image (path to image file), link, github
   ================================================================ */

const PROJECTS = [
  {
    id: 1,
    title: "IbraCheck",
    category: "FinTech Tool",
    emoji: "✅",
    image: "",            // Replace with: "images/ibracheck.jpg"
    year: "2024",
    status: "Live",
    description: "A smart verification and checklist management tool designed to streamline financial auditing and compliance workflows for small businesses.",
    problem: "Small businesses in Ghana were losing time and money manually tracking compliance checklists and financial audits without a centralised system.",
    solution: "Built IbraCheck as a clean, web-based tool that digitises checklists, tracks completion status in real time, and generates simple audit-ready reports.",
    tech: ["HTML", "CSS", "JavaScript", "LocalStorage API"],
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "B_lit Hairs",
    category: "E-Commerce",
    emoji: "💇",
    image: "",            // Replace with: "images/blit-hairs.jpg"
    year: "2024",
    status: "Live",
    description: "A premium hair products e-commerce website for a Ghanaian beauty brand, featuring a product catalogue, ordering system, and WhatsApp integration.",
    problem: "The hair brand had no online presence and relied entirely on word-of-mouth and walk-in customers, severely limiting their reach.",
    solution: "Designed and built a stylish product showcase site with clear CTAs, direct WhatsApp ordering, and a mobile-first experience for Ghanaian shoppers.",
    tech: ["HTML", "CSS", "JavaScript", "WhatsApp API"],
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "COMSA Website",
    category: "Organisation Site",
    emoji: "🎓",
    image: "",            // Replace with: "images/comsa.jpg"
    year: "2023",
    status: "Live",
    description: "The official website for COMSA (Commerce Students Association), built to represent the organisation, publish events, and connect students.",
    problem: "COMSA had no digital home. Members struggled to find updates about events, executives, and association activities.",
    solution: "Created a clean, professional site with a dynamic news/events section, executive profiles, and a contact system — giving the association a strong online identity.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "#",
    github: "#"
  },
  {
    id: 4,
    title: "SRC Campaign Website",
    category: "Campaign Site",
    emoji: "🗳️",
    image: "",            // Replace with: "images/src-campaign.jpg"
    year: "2023",
    status: "Completed",
    description: "A campaign website built for a Student Representative Council (SRC) presidential candidate, highlighting their manifesto, vision, and team.",
    problem: "The candidate needed to communicate their manifesto and win votes among hundreds of students, but had no digital platform to reach voters effectively.",
    solution: "Delivered a compelling, mobile-friendly campaign site with a hero manifesto section, animated counters, a team display, and social sharing — built in under 48 hours.",
    tech: ["HTML", "CSS", "JavaScript", "CSS Animations"],
    link: "#",
    github: "#"
  },
  {
    id: 5,
    title: "FarmLink",
    category: "AgriTech Platform",
    emoji: "🌾",
    image: "",            // Replace with: "images/farmlink.jpg"
    year: "2025",
    status: "In Progress",
    description: "FarmLink is a digital bridge between Ghanaian smallholder farmers and buyers — enabling farmers to list produce, connect with buyers, and access fair market prices without middlemen.",
    problem: "Smallholder farmers across Ghana consistently receive far below market value for their produce because they lack direct access to buyers and real-time price information, leaving them trapped in a cycle of poverty.",
    solution: "Building FarmLink as a lightweight, mobile-first web platform where farmers can register, list their produce with photos and quantities, and connect directly with verified buyers — cutting out exploitative middlemen and ensuring fairer trade.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "REST API"],
    link: "#",
    github: "#"
  }

  /*
  ──────────────────────────────────────────────────────────────
  TEMPLATE: Copy and paste this block to add a new project
  ──────────────────────────────────────────────────────────────
  ,{
    id: 6,                           // increment the number
    title: "Your Project Name",
    category: "Category (e.g. Web App)",
    emoji: "🚀",                     // any emoji as fallback icon
    image: "images/project6.jpg",   // optional: leave "" if no image
    year: "2025",
    status: "Live",                  // "Live" | "In Progress" | "Completed"
    description: "A short summary shown on the card.",
    problem: "What problem did this project solve?",
    solution: "How did you solve it?",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://yoursite.com",    // optional
    github: "https://github.com/you" // optional
  }
  ──────────────────────────────────────────────────────────────
  */
];