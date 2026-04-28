// ===== PLANT CATALOG DATA =====
// Global: window.PLANT_CATALOG

var PLANT_CATALOG = [
  {
    id: 1,
    name: "Saguaro Cactus",
    species: "Carnegiea gigantea",
    emoji: "🌵",
    description: "The iconic saguaro is the largest cactus in the United States, native to the Sonoran Desert. It grows slowly but can live for over 150 years, eventually developing the classic branching arms. A true symbol of the American Southwest.",
    sunlight: "Full Sun",
    water: "Every 14 days",
    waterDays: 14,
    difficulty: "Easy"
  },
  {
    id: 2,
    name: "Pothos",
    species: "Epipremnum aureum",
    emoji: "🌿",
    description: "One of the most forgiving houseplants around. Pothos thrives in low light and irregular watering, making it perfect for beginners. Its trailing vines can grow several feet long and look stunning in hanging baskets.",
    sunlight: "Low to Bright Indirect",
    water: "Every 7 days",
    waterDays: 7,
    difficulty: "Easy"
  },
  {
    id: 3,
    name: "Cherry Blossom",
    species: "Prunus serrulata",
    emoji: "🌸",
    description: "Celebrated across Japan and the world, the cherry blossom tree produces breathtaking pink blooms each spring. The fleeting beauty of its flowers has inspired poetry and art for centuries.",
    sunlight: "Full Sun",
    water: "Every 5 days",
    waterDays: 5,
    difficulty: "Moderate"
  },
  {
    id: 4,
    name: "Sunflower",
    species: "Helianthus annuus",
    emoji: "🌻",
    description: "Sunflowers are heliotropic — they track the sun across the sky when young. Their bright yellow heads can grow up to 12 inches in diameter and produce edible seeds rich in healthy fats.",
    sunlight: "Full Sun",
    water: "Every 3 days",
    waterDays: 3,
    difficulty: "Easy"
  },
  {
    id: 5,
    name: "Tulip",
    species: "Tulipa gesneriana",
    emoji: "🌷",
    description: "Tulips are spring-blooming perennials that come in nearly every color imaginable. Originally from Central Asia, they became so prized in 17th-century Holland that they sparked the world's first speculative bubble: Tulip Mania.",
    sunlight: "Full Sun",
    water: "Every 4 days",
    waterDays: 4,
    difficulty: "Moderate"
  },
  {
    id: 6,
    name: "Monstera",
    species: "Monstera deliciosa",
    emoji: "🍃",
    description: "Known as the 'Swiss Cheese Plant' for its distinctive split leaves, Monstera is a tropical beauty that has taken the interior design world by storm. In the wild it climbs rainforest trees using aerial roots.",
    sunlight: "Bright Indirect",
    water: "Every 7 days",
    waterDays: 7,
    difficulty: "Easy"
  },
  {
    id: 7,
    name: "Aloe Vera",
    species: "Aloe barbadensis miller",
    emoji: "🌱",
    description: "Aloe vera has been used medicinally for thousands of years. The gel inside its thick leaves soothes burns and skin irritation. It stores water in its leaves, making it extremely drought-tolerant.",
    sunlight: "Bright Indirect",
    water: "Every 14 days",
    waterDays: 14,
    difficulty: "Easy"
  },
  {
    id: 8,
    name: "Lavender",
    species: "Lavandula angustifolia",
    emoji: "💜",
    description: "Lavender is prized for its calming fragrance and beautiful purple spikes. It's used in aromatherapy, cooking, and cosmetics. Bees and butterflies adore it, making it a wonderful addition to any pollinator garden.",
    sunlight: "Full Sun",
    water: "Every 10 days",
    waterDays: 10,
    difficulty: "Moderate"
  },
  {
    id: 9,
    name: "Fiddle Leaf Fig",
    species: "Ficus lyrata",
    emoji: "🌳",
    description: "The fiddle leaf fig is a dramatic statement plant with large, violin-shaped leaves. It can grow into a small indoor tree and is beloved by interior designers. It prefers consistency — avoid moving it once it's happy.",
    sunlight: "Bright Indirect",
    water: "Every 7 days",
    waterDays: 7,
    difficulty: "Hard"
  },
  {
    id: 10,
    name: "Peace Lily",
    species: "Spathiphyllum wallisii",
    emoji: "🤍",
    description: "Peace lilies are elegant plants that thrive in shade and produce beautiful white blooms. They are also excellent air purifiers, removing toxins like benzene and formaldehyde from indoor environments.",
    sunlight: "Low to Medium Indirect",
    water: "Every 5 days",
    waterDays: 5,
    difficulty: "Easy"
  },
  {
    id: 11,
    name: "Bamboo",
    species: "Bambusoideae spp.",
    emoji: "🎋",
    description: "Bamboo is the fastest-growing plant on Earth — some species can grow nearly a meter per day. It's used for construction, food, textiles, and paper. Lucky bamboo is a popular feng shui plant for homes.",
    sunlight: "Full Sun to Partial Shade",
    water: "Every 3 days",
    waterDays: 3,
    difficulty: "Easy"
  },
  {
    id: 12,
    name: "Rose",
    species: "Rosa × hybrida",
    emoji: "🌹",
    description: "Roses are among the world's most beloved flowers, cultivated for over 5,000 years. With thousands of varieties ranging from miniature to climbing, there's a rose for every garden. They symbolize love, beauty, and passion.",
    sunlight: "Full Sun",
    water: "Every 3 days",
    waterDays: 3,
    difficulty: "Moderate"
  },
  {
    id: 13,
    name: "Snake Plant",
    species: "Dracaena trifasciata",
    emoji: "🗡️",
    description: "The snake plant is virtually indestructible. It tolerates low light, drought, and neglect better than almost any other houseplant. NASA studies found it to be one of the best plants for improving indoor air quality.",
    sunlight: "Low to Bright Indirect",
    water: "Every 14 days",
    waterDays: 14,
    difficulty: "Easy"
  },
  {
    id: 14,
    name: "Orchid",
    species: "Phalaenopsis amabilis",
    emoji: "🌺",
    description: "Orchids are one of the largest plant families on Earth with over 25,000 species. The moth orchid is the most popular houseplant orchid, producing elegant blooms that can last for months with proper care.",
    sunlight: "Bright Indirect",
    water: "Every 7 days",
    waterDays: 7,
    difficulty: "Moderate"
  },
  {
    id: 15,
    name: "Basil",
    species: "Ocimum basilicum",
    emoji: "🌿",
    description: "Sweet basil is the king of culinary herbs. Essential to Italian cuisine, it's the star ingredient in pesto and pairs beautifully with tomatoes. Grow it on a sunny windowsill for a constant supply of fresh leaves.",
    sunlight: "Full Sun",
    water: "Every 2 days",
    waterDays: 2,
    difficulty: "Easy"
  },
  {
    id: 16,
    name: "Bird of Paradise",
    species: "Strelitzia reginae",
    emoji: "🦜",
    description: "Named for its striking orange and blue flowers that resemble a tropical bird in flight, the bird of paradise is a showstopper. Native to South Africa, it thrives in warm, sunny conditions and makes a bold statement indoors.",
    sunlight: "Full Sun to Bright Indirect",
    water: "Every 7 days",
    waterDays: 7,
    difficulty: "Moderate"
  },
  {
    id: 17,
    name: "Venus Flytrap",
    species: "Dionaea muscipula",
    emoji: "🪤",
    description: "The Venus flytrap is one of nature's most fascinating carnivorous plants. Its hinged traps snap shut in under a second when triggered by insects. Native to the bogs of North and South Carolina, it needs distilled water and high humidity.",
    sunlight: "Full Sun",
    water: "Every 3 days",
    waterDays: 3,
    difficulty: "Hard"
  },
  {
    id: 18,
    name: "Jade Plant",
    species: "Crassula ovata",
    emoji: "💚",
    description: "The jade plant is a succulent with thick, glossy oval leaves that resemble jade stones. In many cultures it's considered a symbol of good luck and prosperity. With proper care it can live for decades, becoming a cherished heirloom.",
    sunlight: "Bright Indirect to Full Sun",
    water: "Every 14 days",
    waterDays: 14,
    difficulty: "Easy"
  },
  {
    id: 19,
    name: "Fern",
    species: "Nephrolepis exaltata",
    emoji: "🌾",
    description: "The Boston fern is a lush, feathery plant that loves humidity and indirect light. Ferns are among the oldest plant groups on Earth, having existed for over 360 million years. They're excellent at adding a soft, natural texture to any space.",
    sunlight: "Indirect Light",
    water: "Every 3 days",
    waterDays: 3,
    difficulty: "Moderate"
  },
  {
    id: 20,
    name: "Cactus",
    species: "Mammillaria gracilis",
    emoji: "🌵",
    description: "The thimble cactus is a small, clustering cactus covered in soft white spines. It produces cheerful yellow flowers in spring and is incredibly easy to care for. Perfect for a sunny desk or windowsill, it thrives on minimal attention.",
    sunlight: "Full Sun",
    water: "Every 14 days",
    waterDays: 14,
    difficulty: "Easy"
  }
];
