
import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  // Trending
  {
    id: '1',
    name: 'Aura Gaming Headset Pro',
    price: 4999,
    originalPrice: 7999,
    rating: 4.8,
    reviews: 1250,
    image: 'https://picsum.photos/seed/h1/800/1200',
    category: 'Trending',
    description: 'Experience 7.1 spatial audio like never before. Designed for comfort and cinematic sound quality.',
    isTrending: true,
    isGaming: true,
    features: ['Spatial Audio', '50hr Battery', 'Noise Cancellation']
  },
  {
    id: '2',
    name: 'Zenith Smart Watch X',
    price: 3499,
    originalPrice: 5999,
    rating: 4.6,
    reviews: 840,
    image: 'https://picsum.photos/seed/w1/800/1200',
    category: 'Trending',
    description: 'Sleek, powerful, and ready for your active lifestyle. Heart rate, SPO2, and GPS included.',
    isTrending: true,
    features: ['AMOLED Display', 'IP68 Waterproof', '20 Sports Modes']
  },
  {
    id: '3',
    name: 'Vortex Mechanical Keyboard',
    price: 6499,
    originalPrice: 9999,
    rating: 4.9,
    reviews: 620,
    image: 'https://picsum.photos/seed/k1/800/1200',
    category: 'Gaming',
    description: 'Hot-swappable switches with stunning RGB lighting. Perfect for pro gamers and enthusiasts.',
    isGaming: true,
    features: ['Gateron Switches', 'PBT Keycaps', 'Aluminium Frame']
  },
  {
    id: '4',
    name: 'Cyberpunk Wallpaper Bundle',
    price: 199,
    originalPrice: 999,
    rating: 4.5,
    reviews: 3200,
    image: 'https://picsum.photos/seed/d1/800/1200',
    category: 'Digital',
    isDigital: true,
    description: 'High-resolution 8K wallpapers for your desktop and mobile setup. Instant download.',
    features: ['8K Resolution', 'Desktop & Mobile', 'Lifetime Updates']
  },
  {
    id: '5',
    name: 'Lumina RGB Smart Bulb',
    price: 899,
    originalPrice: 1599,
    rating: 4.4,
    reviews: 1450,
    image: 'https://picsum.photos/seed/s1/800/1200',
    category: 'Smart Gadgets',
    description: 'Control your room lighting with your phone or voice. 16 million colors to choose from.',
    features: ['Alexa/Google Home', 'Music Sync', 'Schedule Timer']
  },
  {
    id: '6',
    name: 'Nebula Mini Projector',
    price: 12999,
    originalPrice: 19999,
    rating: 4.7,
    reviews: 430,
    image: 'https://picsum.photos/seed/p1/800/1200',
    category: 'Home & Utility',
    description: 'Turn your bedroom into a cinema. Full HD resolution with built-in speakers.',
    features: ['1080p Native', 'Built-in Apps', '120 inch Display']
  },
  {
    id: '7',
    name: 'Titan Pro Gaming Mouse',
    price: 2499,
    originalPrice: 4499,
    rating: 4.8,
    reviews: 980,
    image: 'https://picsum.photos/seed/m1/800/1200',
    category: 'Gaming',
    isGaming: true,
    description: 'Ultra-lightweight mouse with professional-grade sensor for pinpoint accuracy.',
    features: ['16k DPI', '60g Weight', 'Lag-free Wireless']
  },
  {
    id: '8',
    name: 'Masterclass: SEO Secrets',
    price: 999,
    originalPrice: 4999,
    rating: 4.9,
    reviews: 5600,
    image: 'https://picsum.photos/seed/e1/800/1200',
    category: 'Digital',
    isDigital: true,
    description: 'The ultimate guide to ranking on page 1. Includes case studies and checklists.',
    features: ['Video Tutorials', 'Checklists', 'Certificate']
  },
  {
    id: '9',
    name: 'Quantum Earbuds G2',
    price: 2999,
    originalPrice: 5999,
    rating: 4.6,
    reviews: 1100,
    image: 'https://picsum.photos/seed/eb1/800/1200',
    category: 'Trending',
    description: 'Deep bass and crystal clear calls. Low latency mode for mobile gaming.',
    features: ['40ms Latency', 'Fast Charging', 'Dual Mic']
  },
  {
    id: '10',
    name: 'Eco-Smart Humidifier',
    price: 1899,
    originalPrice: 3299,
    rating: 4.3,
    reviews: 520,
    image: 'https://picsum.photos/seed/h2/800/1200',
    category: 'Home & Utility',
    description: 'Maintain perfect humidity levels in your home. Quiet operation and elegant design.',
    features: ['Aromatherapy Ready', '2L Capacity', 'Auto Shut-off']
  }
];
