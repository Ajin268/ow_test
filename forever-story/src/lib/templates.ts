export type TemplateCategory =
  | "Traditional"
  | "Royal"
  | "Minimal"
  | "Floral"
  | "South Indian"
  | "Christian"
  | "Muslim"
  | "Modern";

export interface ColorPalette {
  primary: string;
  accent: string;
  bg: string;
  cardBg: string;
  border: string;
  text: string;
  subText: string;
}

export interface TemplateContent {
  brideName: string;
  groomName: string;
  date: string;
  dateDisplay: string;
  time: string;
  venue: string;
  address: string;
  familyLine: string;
  tagline: string;
  rsvpDate: string;
  music: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  previewImage: string;
  fontStyle: "serif" | "sans" | "script";
  typography: "Classic Serif" | "Modern Minimal" | "Royal Script";
  colorPalette: ColorPalette;
  bgColor: string;
  defaultContent: TemplateContent;
}

export const templates: Template[] = [
  // ─── 1. Royal Ganesh — Traditional Hindu ──────────────────────────
  {
    id: "royal-ganesh",
    name: "The Royal Ganesh",
    description: "Deep maroon with gold mandala borders, Ganesh motif and lotus dividers.",
    category: "Traditional",
    previewImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDSJN_Ej4Nz-Kgrf6uEqXjdF-5gH8XseNm4HHEsreJJOy9QLnPnvMIfmt4uL5ufaMxk5psjxF-t764rAtGwUPeDjbB66Raqej0vTaiHV6Hxgtxpbc3Qr6mFVjd2dSv4avnJ-bNaiShEgj12r9HxhBjbJrHTA-FKJTtSlw76_a4ckHigPSYhb1MkB0dlbJX4-p8tYqIwxTCizpq7eQXAiymQy-UZyJ0Q8qagnTRKkrQMaAV9yzsrZU4nhpJmkIkaz4fpxGmMZs5XW2o",
    fontStyle: "script",
    typography: "Royal Script",
    colorPalette: {
      primary: "#5e1520",
      accent: "#e9c349",
      bg: "#5e1520",
      cardBg: "#fff9f0",
      border: "#e9c349",
      text: "#3a0a10",
      subText: "#e9c349",
    },
    bgColor: "#5e1520",
    defaultContent: {
      brideName: "Ananya",
      groomName: "Vikram",
      date: "December 12, 2025",
      dateDisplay: "December Twelfth, Twenty-Twenty-Five",
      time: "11:00 AM",
      venue: "Taj Falaknuma Palace",
      address: "Hyderabad, Telangana, India",
      familyLine: "With blessings of their families",
      tagline: "With Blessings of Their Families",
      rsvpDate: "November 25, 2025",
      music: "Shehnai Raag · Traditional",
    },
  },

  // ─── 2. Nikah Arch — Muslim ────────────────────────────────────────
  {
    id: "nikah-arch",
    name: "Nikah Arch",
    description: "Deep navy with Islamic geometric patterns, Mughal arch and arabesque borders.",
    category: "Muslim",
    previewImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDGFBZRL3FK9H35e8HEb_lQoPwlw6hUEtnrclohDnorcPBfQ87ALYcOTadqkymrRW576C7irbf54abKBoiBlFNIofd3JKR1r27_bTBbv0T7ZQ_n3-fs7dIr2Id7DxHDwZCxyuWVBNp89SFKwcmrffrzJqjNb4zOOpXFXFxVOLNsYwrOfqoeZ_L_gBUqhrq1KIJy8g_nDaGMS4_-RKVD4_TYCj8yg7clwZWaRy5lOvVAkY39_NFAJkhGcmw-bhuE4bXsXJ5_-zRhK4o",
    fontStyle: "script",
    typography: "Royal Script",
    colorPalette: {
      primary: "#0d1b2a",
      accent: "#d4af37",
      bg: "#0d1b2a",
      cardBg: "#fffef8",
      border: "#d4af37",
      text: "#0a1520",
      subText: "#d4af37",
    },
    bgColor: "#0d1b2a",
    defaultContent: {
      brideName: "Zara",
      groomName: "Ibrahim",
      date: "September 20, 2025",
      dateDisplay: "September Twentieth, Twenty-Twenty-Five",
      time: "7:00 PM",
      venue: "The Grand Hyatt",
      address: "Dubai, United Arab Emirates",
      familyLine: "Bismillah ir-Rahman ir-Rahim",
      tagline: "Bismillah ir-Rahman ir-Rahim",
      rsvpDate: "September 5, 2025",
      music: "Nasheed · Traditional",
    },
  },

  // ─── 3. Ivory Chapel — Christian Luxury ───────────────────────────
  {
    id: "ivory-chapel",
    name: "Ivory Chapel",
    description: "Warm ivory with detailed botanical rose corners, cross motif and rose-gold accents.",
    category: "Christian",
    previewImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDe8ytx4hkBO6aswHVxBcagxOynoB1wNNnR-XwGDSwvTqnzD_2xAKCZIJyuCtkNCd2O1Rx7dXOlFkJ_DEb1f6v7C-1cn_-oFpT9nHR3hZo3EDnxu0UxBqBgGY9krCWptth0ndynO4X5dy0ci_C_I8zt-eu_6f-pUfIK-Ruz21mpwV6OUSpmE3HDJ223tt5-j8DtVMsDKG0UP1Kh-49lm6YSS7THQt-Yfv28mW-WC6DAmBFxmzAZUJ44B0e7IRuwRtfP1lqeoAIqBGU",
    fontStyle: "serif",
    typography: "Classic Serif",
    colorPalette: {
      primary: "#3d2314",
      accent: "#c8956c",
      bg: "#faf6f0",
      cardBg: "#faf6f0",
      border: "#c8956c",
      text: "#3d2314",
      subText: "#7a5c3e",
    },
    bgColor: "#f0e8dc",
    defaultContent: {
      brideName: "Grace",
      groomName: "Michael",
      date: "April 19, 2026",
      dateDisplay: "April Nineteenth, Twenty-Twenty-Six",
      time: "3:00 PM",
      venue: "St. Patrick's Cathedral",
      address: "New York City, USA",
      familyLine: "Together with their parents",
      tagline: "Together With Their Parents",
      rsvpDate: "April 1, 2026",
      music: "Ave Maria · Schubert",
    },
  },

  // ─── 4. Editorial Noir — Minimal Modern ───────────────────────────
  {
    id: "editorial-noir",
    name: "Editorial Noir",
    description: "Cream with hairline frames, oversized names and zero decorative clutter.",
    category: "Minimal",
    previewImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD4yYSgldO1K1KBFkgDwuwE6_qx32D5t-Khvqt0iNMEAj0mB_gXs-WMf6CS8jKiQHggS6fo1IqslkdmxYgt9zMIDjiUiLLDGv0tqeONKMwy4tfes6EpegnK6TX7Irb7uuykAYp4jGdC2tUfDv_cvRH97pkUUXXoG8yvFU9Aqk-jCmCkAHJ93kuZmclJnN8WGFxTVNv94FYgNonDieDI-ceO586Jmn0VC_cSWkPJSOlIe19zLyZ77NpgrspuEd9wRHszt80BMpgmEOM",
    fontStyle: "sans",
    typography: "Modern Minimal",
    colorPalette: {
      primary: "#111111",
      accent: "#c9a84c",
      bg: "#f5f0e8",
      cardBg: "#f5f0e8",
      border: "#111111",
      text: "#111111",
      subText: "#555555",
    },
    bgColor: "#e8e4dc",
    defaultContent: {
      brideName: "Emma",
      groomName: "James",
      date: "March 15, 2026",
      dateDisplay: "March Fifteenth, Twenty-Twenty-Six",
      time: "4:00 PM",
      venue: "The Whitechapel Gallery",
      address: "London, United Kingdom",
      familyLine: "With joy in our hearts",
      tagline: "We're Getting Married",
      rsvpDate: "March 1, 2026",
      music: "Gymnopédie No. 1 · Satie",
    },
  },

  // ─── 5. Botanical Bloom — Floral Watercolor ───────────────────────
  {
    id: "botanical-bloom",
    name: "Botanical Bloom",
    description: "Soft cream with watercolor-style rose and peony corner bouquets.",
    category: "Floral",
    previewImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCFOQP5Gm-gFPXUpXJTIL-UYvYE9oV2m5bLtZ36s4H4B6FqW1xYhIfJGkANQtP9EiaRLGkPQvpBrspD9s-a4WQgqcUEin8LHTK-uV4Wm7TbITYV3fP7JvVvwubyXwxmY6GjJAzPoK4Pn00CiXpbkbKQt7pKunS4QTDZo2dSDI-WOnL5RfqfuQcHm8PnNe_teqTugTyX-qgkht8AIX_2iUsTk7rx6MqSK8r3tNYS-CpYKCUdsIPG-iLxnpV8kPy-MHf_1hsJACt1ZfY",
    fontStyle: "script",
    typography: "Royal Script",
    colorPalette: {
      primary: "#4a1c24",
      accent: "#c8596a",
      bg: "#fdf8f5",
      cardBg: "#fdf8f5",
      border: "#d4a5a5",
      text: "#4a1c24",
      subText: "#7a4a50",
    },
    bgColor: "#f5ede8",
    defaultContent: {
      brideName: "Sophie",
      groomName: "Oliver",
      date: "June 21, 2025",
      dateDisplay: "June Twenty-First, Twenty-Twenty-Five",
      time: "5:30 PM",
      venue: "Château de Vilette",
      address: "Normandy, France",
      familyLine: "With joy in our hearts",
      tagline: "With Joy in Our Hearts",
      rsvpDate: "June 1, 2025",
      music: "Canon in D · Pachelbel",
    },
  },

  // ─── 6. Photo Luxe — Photo Wedding ────────────────────────────────
  {
    id: "photo-luxe",
    name: "Photo Luxe",
    description: "Magazine-style layout with large hero photo area and gold foil typography.",
    category: "Modern",
    previewImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCKIavMo_mm-8xuLFRi8o1sse3FaN4gk0Py2lgpL2PtDq2RgtkcHI9rhlMO7dH0UVYd9hg7cJBMAdsY1FGJqJdrBrBfZH5_FfQQBvf47_X-X4C4wdLgW-Ty-WwgPvAC93heUi4VTP3edFy_e0exWtDIjGIBJxUtaFAb9sn4kjZo5Ww2PBaZGN1h2UUqqVUdrwX3DJnKy9ojVErLDC1NAQzvgqwaRFYvfPTp8e5VBqRrERndQtXbqjtO1Xmh_kWZuCNWCVgnwsw26Rs",
    fontStyle: "serif",
    typography: "Classic Serif",
    colorPalette: {
      primary: "#1a1a1a",
      accent: "#e9c349",
      bg: "#1a1a1a",
      cardBg: "#fafafa",
      border: "#e9c349",
      text: "#1a1a1a",
      subText: "#735c00",
    },
    bgColor: "#1a1a1a",
    defaultContent: {
      brideName: "Alexandria",
      groomName: "Benjamin",
      date: "October 24, 2025",
      dateDisplay: "October Twenty-Fourth, Twenty-Twenty-Five",
      time: "7:00 PM",
      venue: "Saint Regis Estate",
      address: "Florence, Italy",
      familyLine: "The honor of your presence is requested",
      tagline: "The Honor of Your Presence",
      rsvpDate: "October 1, 2025",
      music: "Cello Suite No. 1 · Bach",
    },
  },

  // ─── 7. Bold Date — Save The Date ─────────────────────────────────
  {
    id: "bold-date",
    name: "Bold Date",
    description: "Dramatic save-the-date with oversized gold numerals and art deco frame.",
    category: "Modern",
    previewImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7QlH6C1pB6B8oTIUPjQoExcwK3HFwlC1WweuLi48w0cKWL7Ak-GYLTceq9DLLqfmMQr5dWAvF8yxubsahMPUhmRVV5BHChwAkHaNCK6p-SKq29-BVkjh3hKMUQF53DoIpQVoi3thTT-njfWCicjP5uCI3nPkau1s33O5_EQWUu9pR68qdYJRykD26x4FJ_uCBXbpNwHVoq5eBHuvxhu08ydrUTfgsXzr4RoHTggHpG4QqY5zqcd6XXIeyDxHI538o8zYCabmNhF8",
    fontStyle: "serif",
    typography: "Classic Serif",
    colorPalette: {
      primary: "#0a0a0a",
      accent: "#e9c349",
      bg: "#0a0a0a",
      cardBg: "#0f0f0f",
      border: "#e9c349",
      text: "#f5f0e8",
      subText: "#e9c349",
    },
    bgColor: "#0a0a0a",
    defaultContent: {
      brideName: "Priya",
      groomName: "Arjun",
      date: "November 18, 2025",
      dateDisplay: "November Eighteenth, Twenty-Twenty-Five",
      time: "6:00 PM",
      venue: "The Oberoi Udaivilas",
      address: "Udaipur, Rajasthan",
      familyLine: "Together with their families",
      tagline: "Save The Date",
      rsvpDate: "November 1, 2025",
      music: "Raag Yaman · Sitar",
    },
  },

  // ─── 8. Art Deco Gold — Luxury Reception ──────────────────────────
  {
    id: "art-deco-gold",
    name: "Art Deco Gold",
    description: "Black with champagne gold art deco borders, sunburst motif and foil names.",
    category: "Royal",
    previewImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAq6f6z40DPEYPBVjWHcQdsYYLHZklnbOOJPXZFU1ZFcaBmeI8QXTfeg4kV86bAjiSDInc8WRIFMCqRzxp5FmIYfS9CB4kqPNRnGLkNQPvtcprL9D7twzCzHm9Pab6eGNVX13nNEv6pjog3t2Q5-xhVufzOBNwnJDTyXC18GKt9RaWWOTeyONZjeBRNIP278nhQ2sd-Mh7VIj-vaodmyb3HM-h62qAZwlNT7QiHW1oOBxceoYOI-_FKU-ZsYuJsfW7rc95QNyH-iRY",
    fontStyle: "serif",
    typography: "Classic Serif",
    colorPalette: {
      primary: "#0d0d0d",
      accent: "#c9a84c",
      bg: "#0d0d0d",
      cardBg: "#0d0d0d",
      border: "#c9a84c",
      text: "#fdf9f5",
      subText: "#c9a84c",
    },
    bgColor: "#0d0d0d",
    defaultContent: {
      brideName: "Kavya",
      groomName: "Rohan",
      date: "February 14, 2026",
      dateDisplay: "February Fourteenth, Twenty-Twenty-Six",
      time: "8:00 PM",
      venue: "ITC Grand Chola",
      address: "Chennai, Tamil Nadu, India",
      familyLine: "Request the pleasure of your company",
      tagline: "Request the Pleasure of Your Company",
      rsvpDate: "January 28, 2026",
      music: "Nadaswaram · Classical",
    },
  },
];

export const categories: TemplateCategory[] = [
  "Traditional",
  "Royal",
  "Minimal",
  "Floral",
  "South Indian",
  "Christian",
  "Muslim",
  "Modern",
];

export function getTemplateById(id: string): Template | undefined {
  return templates.find((t) => t.id === id);
}
