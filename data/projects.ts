export interface Project {
  id: string
  title: string
  year: string
  image: string
  description: string
  category: string
}

// Replace these placeholder URLs with your actual image URLs
// You can use Cloudinary, Framer Assets, or any image hosting service

export const projects: Project[] = [
  {
    id: "diode-computers",
    title: "Diode Computers",
    year: "2024",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80",
    description: "A new approach to personal computing.",
    category: "Product",
  },
  {
    id: "1x-neo-gamma",
    title: "1x Neo Gamma",
    year: "2024",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1920&q=80",
    description: "Humanoid robotics for the home.",
    category: "Product",
  },
  {
    id: "seed-toilet-stool",
    title: "Seed Toilet Stool",
    year: "2023",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1920&q=80",
    description: "Reimagining bathroom ergonomics.",
    category: "Product",
  },
  {
    id: "oem-care-kit",
    title: "OEM Care Kit",
    year: "2023",
    image: "https://images.unsplash.com/photo-1585792180666-f7347f490ee2?w=1920&q=80",
    description: "Essential care for electronic devices.",
    category: "Product",
  },
  {
    id: "air-company",
    title: "Air Company",
    year: "2023",
    image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1920&q=80",
    description: "Carbon-negative technology products.",
    category: "Identity",
  },
  {
    id: "new-computer",
    title: "New Computer",
    year: "2022",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1920&q=80",
    description: "Minimal computing for maximum focus.",
    category: "Product",
  },
  {
    id: "quiet-hours",
    title: "Quiet Hours",
    year: "2022",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1920&q=80",
    description: "Sound design for better sleep.",
    category: "Interactive",
  },
  {
    id: "ark-1",
    title: "ARK 1",
    year: "2021",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&q=80",
    description: "The future of personal transportation.",
    category: "Product",
  },
  {
    id: "mercedes-bus",
    title: "Mercedes Bus",
    year: "2021",
    image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=1920&q=80",
    description: "Redefining public transportation.",
    category: "Space",
  },
  {
    id: "nonfood",
    title: "Nonfood",
    year: "2020",
    image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=1920&q=80",
    description: "Sustainable nutrition for the future.",
    category: "Identity",
  },
]

// For testing with placeholder images
export const getPlaceholderImage = (index: number) => {
  return `https://picsum.photos/1920/1080?random=${index}`
}
