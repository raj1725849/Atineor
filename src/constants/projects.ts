export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  year: string;
  url: string;
  image: string;
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: "reality-mantra",
    name: "Reality Mantra",
    category: "Interactive 3D Real Estate",
    year: "2025",
    url: "https://reality-mantra-1c67.vercel.app/",
    image: "/images/projects/reality_mantra.png"
  },
  {
    id: "floema",
    name: "Floema",
    category: "Botanic & Creative Studio",
    year: "2024",
    url: "https://www.floema.com/en",
    image: "/images/projects/floema.png"
  },
  {
    id: "utthrift",
    name: "UT Thrift",
    category: "E-commerce & Thrift Store",
    year: "2024",
    url: "https://utthrift.vercel.app/",
    image: "/images/projects/utthrift.png"
  },
  {
    id: "harleen-properties",
    name: "Harleen Properties",
    category: "Premium Housing Agency",
    year: "2026",
    url: "https://harleen-properties.vercel.app/",
    image: "/images/projects/harleen_properties.png"
  },
  {
    id: "mahalakshmi",
    name: "Mahalakshmi Real Estate",
    category: "Property Search Engine",
    year: "2025",
    url: "https://mahalakshmi-real-estate.vercel.app/",
    image: "/images/projects/mahalakshmi.png"
  },
  {
    id: "design-studio",
    name: "Design Studio",
    category: "Digital Agency Showcase",
    year: "2025",
    url: "https://desgin-studio.vercel.app/",
    image: "/images/projects/design_studio.png"
  }
];
