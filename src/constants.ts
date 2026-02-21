export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  fullDescription: string;
  image: string;
  stats: {
    label: string;
    value: string;
  }[];
  features: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 'urban-heights',
    title: 'Urban Heights',
    category: 'Residential',
    location: 'Indiranagar, Bangalore',
    description: 'A luxury 15-story residential complex featuring sustainable design and modern amenities.',
    fullDescription: 'Urban Heights stands as a testament to modern living in the heart of Bangalore. This project integrates green building practices with high-end luxury. Each apartment is designed to maximize natural light and ventilation, reducing energy consumption while providing a serene living environment.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    stats: [
      { label: 'Area', value: '45,000 sq.ft' },
      { label: 'Units', value: '48 Luxury Flats' },
      { label: 'Completion', value: '2023' }
    ],
    features: ['Solar Power Integration', 'Rainwater Harvesting', 'Smart Home Automation']
  },
  {
    id: 'tech-park-one',
    title: 'Tech Park One',
    category: 'Commercial',
    location: 'Whitefield, Bangalore',
    description: 'State-of-the-art office space designed for the next generation of tech giants.',
    fullDescription: 'Tech Park One is a Grade-A commercial development in Bangalore\'s tech hub. It features flexible floor plans, high-speed connectivity, and extensive recreational zones for employees. The architecture focuses on collaboration and productivity.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    stats: [
      { label: 'Area', value: '120,000 sq.ft' },
      { label: 'Floors', value: '8' },
      { label: 'Completion', value: '2022' }
    ],
    features: ['Centralized HVAC', 'Double Glazed Windows', 'Ample Parking']
  },
  {
    id: 'serene-villas',
    title: 'Serene Villas',
    category: 'Residential',
    location: 'Sarjapur Road, Bangalore',
    description: 'An exclusive gated community of 20 premium villas surrounded by lush greenery.',
    fullDescription: 'Serene Villas offers a peaceful retreat from the city\'s bustle. Each villa is a masterpiece of contemporary architecture, blending indoor and outdoor spaces seamlessly. Private gardens and a community clubhouse make it the perfect family destination.',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
    stats: [
      { label: 'Area', value: '5 Acres' },
      { label: 'Villas', value: '20' },
      { label: 'Completion', value: '2024' }
    ],
    features: ['Private Pools', 'Landscaped Gardens', '24/7 Security']
  },
  {
    id: 'metro-plaza',
    title: 'Metro Plaza',
    category: 'Retail',
    location: 'MG Road, Bangalore',
    description: 'A vibrant shopping and entertainment destination in the city center.',
    fullDescription: 'Metro Plaza is a landmark retail destination that combines high-street shopping with gourmet dining. Its iconic glass facade and open-air atrium create a unique shopping experience for thousands of daily visitors.',
    image: 'https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&q=80&w=1200',
    stats: [
      { label: 'Area', value: '60,000 sq.ft' },
      { label: 'Outlets', value: '35+' },
      { label: 'Completion', value: '2021' }
    ],
    features: ['Atrium Design', 'Food Court', 'Multi-level Parking']
  },
  {
    id: 'heritage-restoration',
    title: 'Heritage Restoration',
    category: 'Institutional',
    location: 'Malleswaram, Bangalore',
    description: 'Restoring a 100-year-old colonial bungalow into a modern cultural center.',
    fullDescription: 'This project involved the meticulous restoration of a heritage structure. We preserved the original architectural elements while upgrading the foundation and utilities to meet modern safety and accessibility standards.',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200',
    stats: [
      { label: 'Age', value: '105 Years' },
      { label: 'Duration', value: '18 Months' },
      { label: 'Status', value: 'Completed' }
    ],
    features: ['Traditional Lime Plaster', 'Teak Wood Restoration', 'Modern Retrofitting']
  }
];
