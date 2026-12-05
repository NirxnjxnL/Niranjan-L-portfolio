export interface PortfolioCategoryProject {
  title: string
  slug: string
  tag: string
  description: string
  image: string
  color: string
  darkColor: string
}

export interface PortfolioCategory {
  title: string
  description: string
  projects: PortfolioCategoryProject[]
}

export const categories: PortfolioCategory[] = [
  {
    title: "Selected Work",
    description:
      "A collection of brand identities, packaging, social media design, and digital experiences crafted with intention.",
    projects: [
      {
        title: "Bumbblebee Branding Company",
        slug: "le-miami",
        tag: "Graphic Design Internship | Social Media Design",
        description:
          "Social media creatives, festive campaigns, promotional designs, and creative concepts developed for Le Miami Resort during my internship at Bumbblebee Branding Company.",
        image: "/images/bumbblebee/cover.webp",
        color: "from-[#fef3c7] to-[#fef9c3]",
        darkColor: "dark:from-[#451a03] dark:to-[#78350f]",
      },
      {
        title: "Mythili Miracle",
        slug: "mythili-miracle",
        tag: "Ongoing Freelance | YouTube Thumbnail Design & Video Editing",
        description:
          "36+ astrology thumbnail designs across 12 zodiac signs with Kannada typography, custom visual directions, and video editing for a YouTube channel.",
        image: "/images/mythili-miracle/cover.webp",
        color: "from-[#ede9fe] to-[#f5f3ff]",
        darkColor: "dark:from-[#2e1065] dark:to-[#1e1b4b]",
      },
      {
        title: "Lavender Lily",
        slug: "lavender-lily",
        tag: "Client Project | Brand Identity & Packaging",
        description:
          "A premium, modern artisan bakery brand balancing elegance with warmth. Delivered complete visual identity, packaging, and social media templates.",
        image: "/images/lavender-lily/main-logo.png",
        color: "from-[#e4dcf1] to-[#f4f0fa]",
        darkColor: "dark:from-[#4b3e63] dark:to-[#2d253b]",
      },
      {
        title: "iPod — A Modern Take on a Classic",
        slug: "ipod-classic",
        tag: "Concept Project | Product Advertising & Social Media Carousel",
        description:
          "A 10-slide Instagram carousel reinterpreting the original Apple iPod through modern minimalist advertising, bold typography, and visual storytelling.",
        image: "/images/ipod/cover.webp",
        color: "from-[#27272a] to-[#09090b]",
        darkColor: "dark:from-[#18181b] dark:to-[#000000]",
      },
      {
        title: "Pulse Fit",
        slug: "pulse-fit",
        tag: "Concept Project | Brand Identity",
        description:
          "A bold fitness brand identity built around strength, focus, and a unique 'P' heartbeat mark symbolizing cardiovascular vitality.",
        image: "/images/pulse-fit/logo-alt-color.jpg",
        color: "from-[#e6ffed] to-[#f0fff4]",
        darkColor: "dark:from-[#1b4329] dark:to-[#0f2a18]",
      },
      {
        title: "Flowy",
        slug: "flowy",
        tag: "Concept Project | Brand Identity & UI/UX",
        description:
          "A cohesive digital ecosystem and mobile app interface for a calm, minimal wellness brand focusing on mindfulness and balance.",
        image: "/images/flowy/final-logo.png",
        color: "from-[#e6fff2] to-[#f5fffa]",
        darkColor: "dark:from-[#214c38] dark:to-[#133022]",
      },
      {
        title: "Poster Explorations",
        slug: "poster-explorations",
        tag: "Personal & Professional | Digital Art & Poster Design",
        description:
          "A curated collection of professional promotional designs and passion projects exploring visual composition and typography.",
        image: "/images/my-posters/poster-porsche.png",
        color: "from-[#f3e7e9] to-[#e3eeff]",
        darkColor: "dark:from-[#2a1b1f] dark:to-[#141d29]",
      },
    ],
  },
  {
    title: "Design Assignments",
    description:
      "Case studies and creative projects completed as part of professional internship assessments.",
    projects: [
      {
        title: "Gnani.ai",
        slug: "gnani-ai",
        tag: "Design Assignment | Enterprise Presentation & LinkedIn Campaign",
        description:
          "An enterprise voice AI marketing design assignment focused on translating complex technologies into clean, engaging visual communication.",
        image: "/images/gnani-ai/poster-1.png",
        color: "from-[#e6f0ff] to-[#f5f9ff]",
        darkColor: "dark:from-[#1e293b] dark:to-[#0f172a]",
      },
      {
        title: "Table Space",
        slug: "table-space",
        tag: "Design Assignment | Internal Communication Campaign",
        description:
          "An internal employee engagement campaign promoting idea sharing, designed to align with Table Space's premium corporate identity.",
        image: "/images/table-space/poster-1.png",
        color: "from-[#f5f5f5] to-[#fafafa]",
        darkColor: "dark:from-[#262626] dark:to-[#171717]",
      },
      {
        title: "BoxUp Luxury Gifting",
        slug: "boxup-gifting",
        tag: "Design Assignment | Diwali Packaging Design",
        description:
          "A fresh, unique, and classy Diwali-themed packaging suite for premium gifting products featuring abstract heritage artistry.",
        image: "/images/boxup-gifting/hero.png",
        color: "from-[#e6f4ea] to-[#f0fff4]",
        darkColor: "dark:from-[#0d2a19] dark:to-[#07160d]",
      },
      {
        title: "PROOF & BODY",
        slug: "proof-and-body",
        tag: "Design Assessment | Brand Identity & Packaging Exploration",
        description:
          "An exploration of three distinct visual identities and packaging systems for a personal-care brand concept, created as a design assessment for Bumbblebee Branding Company.",
        image: "/images/proof-and-body/card-cover.webp",
        color: "from-[#f0f4f8] to-[#e2e8f0]",
        darkColor: "dark:from-[#18202f] dark:to-[#0f172a]",
      },
    ],
  },
]
