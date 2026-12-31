export const CURRENCY_SYMBOL = '₹';

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN', {
    maximumFractionDigits: 0,
  })}`;
}

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=85';

export const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=1000&q=85';

export const SPECIAL_COMBO_IMAGE =
  'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=1000&q=85';

export const CATEGORIES = [
  {
    id: 'fresh',
    name: 'Fresh Fruits',
    count: '18+ items',
    image:
      'https://images.unsplash.com/photo-1608032643116-54b3f2d1407c?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'organic',
    name: 'Organic Fruits',
    count: '12+ items',
    image:
      'https://images.unsplash.com/photo-1569419910356-f63064754fc9?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'seasonal',
    name: 'Seasonal Fruits',
    count: '15+ items',
    image:
      'https://images.unsplash.com/photo-1606869839194-f092abb43c2e?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'dry',
    name: 'Dry Fruits',
    count: '10+ items',
    image:
      'https://images.unsplash.com/photo-1657986020391-732179775c66?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'combos',
    name: 'Fruit Combos',
    count: '8+ boxes',
    image:
      'https://images.unsplash.com/photo-1547458095-8642c575ed1a?auto=format&fit=crop&w=700&q=80',
  },
];

export const FILTER_TABS = [
  { id: 'all', label: 'All Fruits' },
  { id: 'fresh', label: 'Fresh Fruits' },
  { id: 'organic', label: 'Organic' },
  { id: 'seasonal', label: 'Seasonal' },
  { id: 'dry', label: 'Dry Fruits' },
  { id: 'combos', label: 'Combos' },
];

export const PRODUCTS = [
  {
    id: 'apple',
    name: 'Apple',
    subtitle: 'Crisp Honeycrisp Apples',
    description:
      'Orchard-picked Honeycrisp apples with a sweet-tart crunch, rich in fiber and vitamin C. Perfect for snacking or fresh salads.',
    origin: 'Washington Orchards',
    bestSeller: true,
    category: 'fresh',
    categoryLabel: 'Fresh Fruits',
    tags: ['fresh', 'organic'],
    price: 180,
    originalPrice: 240,
    unit: 'kg',
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'banana',
    name: 'Banana',
    subtitle: 'Sweet Cavendish Bananas',
    description:
      'Naturally ripened organic Cavendish bananas packed with potassium and clean energy for your morning smoothies.',
    origin: 'Local Eco Farms',
    bestSeller: false,
    category: 'organic',
    categoryLabel: 'Organic Fruits',
    tags: ['fresh', 'organic'],
    price: 60,
    originalPrice: 80,
    unit: 'dozen',
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'orange',
    name: 'Orange',
    subtitle: 'Juicy Navel Oranges',
    description:
      'Sun-kissed seedless navel oranges bursting with sweet citrus juice and daily immune-boosting vitamin C.',
    origin: 'Sunny Citrus Groves',
    bestSeller: false,
    category: 'fresh',
    categoryLabel: 'Fresh Fruits',
    tags: ['fresh', 'seasonal'],
    price: 100,
    originalPrice: 140,
    unit: 'kg',
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1609424572698-04d9d2e04954?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'mango',
    name: 'Mango',
    subtitle: 'Golden Alphonso Mangoes',
    description:
      'Rich, aromatic Alphonso mangoes prized for their velvety saffron-gold pulp and unforgettable tropical sweetness.',
    origin: 'Ratnagiri Partner Farms',
    bestSeller: true,
    category: 'seasonal',
    categoryLabel: 'Seasonal Fruits',
    tags: ['seasonal', 'fresh'],
    price: 120,
    originalPrice: 160,
    unit: 'kg',
    rating: 5.0,
    image:
      'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'grapes',
    name: 'Grapes',
    subtitle: 'Sweet Seedless Grapes',
    description:
      'Plump, crisp seedless grapes harvested at peak sugar levels for a refreshing snack straight from the fridge.',
    origin: 'Valley Vineyards',
    bestSeller: false,
    category: 'fresh',
    categoryLabel: 'Fresh Fruits',
    tags: ['fresh', 'organic', 'dry'],
    price: 90,
    originalPrice: 120,
    unit: 'kg',
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1571663716920-9fd87840c9ef?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    subtitle: 'Farm-Fresh Red Strawberries',
    description:
      'Hand-picked organic strawberries with vibrant ruby color and juicy floral sweetness. Zero pesticides or wax.',
    origin: 'Hillside Berry Farms',
    bestSeller: true,
    category: 'organic',
    categoryLabel: 'Organic Fruits',
    tags: ['organic', 'seasonal'],
    price: 150,
    originalPrice: 200,
    unit: 'box',
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'watermelon',
    name: 'Watermelon',
    subtitle: 'Seedless Sugar Baby Melon',
    description:
      'Hydrating, ultra-sweet red watermelon wedges chilled during transit so every slice is crisp and refreshing.',
    origin: 'Riverbed Summer Farms',
    bestSeller: true,
    category: 'seasonal',
    categoryLabel: 'Seasonal Fruits',
    tags: ['seasonal', 'fresh'],
    price: 80,
    originalPrice: 110,
    unit: 'piece',
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'pineapple',
    name: 'Pineapple',
    subtitle: 'Golden Sweet Pineapple',
    description:
      'Naturally sweet golden pineapple with a lush green crown, rich in bromelain and bright tropical tang.',
    origin: 'Tropical Coast Growers',
    bestSeller: false,
    category: 'seasonal',
    categoryLabel: 'Seasonal Fruits',
    tags: ['seasonal', 'combos'],
    price: 95,
    originalPrice: 130,
    unit: 'piece',
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=700&q=80',
  },
];

export const COMBOS = [
  {
    id: 'combo-tropical',
    name: 'Tropical Sunshine Box',
    subtitle: 'Mango, Pineapple & Orange (4 kg)',
    category: 'combos',
    categoryLabel: 'Fruit Combos',
    price: 1099,
    originalPrice: 1499,
    unit: 'box',
    rating: 5.0,
    image:
      'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'combo-berry',
    name: 'Berry & Orchard Combo',
    subtitle: 'Apple, Strawberry & Grapes (3.5 kg)',
    category: 'combos',
    categoryLabel: 'Fruit Combos',
    price: 1299,
    originalPrice: 1699,
    unit: 'box',
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1547458095-8642c575ed1a?auto=format&fit=crop&w=700&q=80',
  },
];

export const ALL_ITEMS = [...PRODUCTS, ...COMBOS];

export const FEATURES = [
  {
    id: 'fresh',
    title: '100% Fresh Fruits',
    desc: 'Picked at peak ripeness each morning and carefully packed to lock in crispness and juice.',
    colorClass: 'icon-green',
    icon: 'shield',
  },
  {
    id: 'organic',
    title: 'Organic Quality',
    desc: 'Grown naturally without harmful chemicals or artificial waxes for wholesome family goodness.',
    colorClass: 'icon-yellow',
    icon: 'leaf',
  },
  {
    id: 'delivery',
    title: 'Fast Delivery',
    desc: 'Temperature-safe doorstep delivery within 2 hours so every fruit arrives cool and crisp.',
    colorClass: 'icon-orange',
    icon: 'truck',
  },
  {
    id: 'price',
    title: 'Affordable Prices',
    desc: 'Direct farm sourcing eliminates middlemen, giving you premium quality at honest everyday prices.',
    colorClass: 'icon-mint',
    icon: 'tag',
  },
];

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Priya Sharma',
    role: 'Verified Customer',
    text: 'The mangoes and strawberries tasted like they were plucked right from a sunny orchard! Packaging was super neat and arrived well before dinner.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&crop=faces&q=80',
  },
  {
    id: 'r2',
    name: 'Daniel Carter',
    role: 'Weekly Subscriber',
    text: 'I order the Tropical Sunshine Box every Monday. Fresh Basket has honestly replaced my supermarket trips — fresher fruits and much better prices.',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&crop=faces&q=80',
  },
  {
    id: 'r3',
    name: 'Maya Patel',
    role: 'Verified Customer',
    text: 'My kids are obsessed with the crisp Honeycrisp apples and sweet seedless grapes. Love that everything is organic and arrives chilled!',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&crop=faces&q=80',
  },
];
