export interface PhoneSpecs {
  display: string;
  processor: string;
  ram: string;
  storage: string;
  camera: {
    rear: string;
    front: string;
    features: string[];
  };
  battery: string;
  charging: string;
  os: string;
  weight: string;
  dimensions: string;
  colors: string[];
  features: string[];
}

export interface Phone {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  image: string;
  specs: PhoneSpecs;
  rating: number;
  reviews: number;
  availability: string;
  launchDate: string;
  category: 'budget' | 'mid-range' | 'flagship' | 'gaming' | 'camera-focused';
}

export const phones: Phone[] = [
  {
    id: 'pixel-8a',
    name: 'Pixel 8a',
    brand: 'Google',
    price: 52999,
    currency: 'INR',
    image: '/images/pixel-8a.jpg',
    specs: {
      display: '6.1" OLED, 1080x2400, 90Hz',
      processor: 'Google Tensor G3',
      ram: '8GB',
      storage: '128GB',
      camera: {
        rear: '64MP main + 13MP ultrawide',
        front: '13MP',
        features: ['OIS', 'Night Sight', 'Magic Eraser', 'Real Tone']
      },
      battery: '4492mAh',
      charging: '18W wired, 7.5W wireless',
      os: 'Android 14',
      weight: '188g',
      dimensions: '152.1 x 72.7 x 8.9 mm',
      colors: ['Obsidian', 'Porcelain', 'Bay'],
      features: ['IP67', 'Titan M security', '7 years updates', 'AI features']
    },
    rating: 4.3,
    reviews: 1247,
    availability: 'In Stock',
    launchDate: '2024-05-07',
    category: 'mid-range'
  },
  {
    id: 'oneplus-12r',
    name: 'OnePlus 12R',
    brand: 'OnePlus',
    price: 39999,
    currency: 'INR',
    image: '/images/oneplus-12r.jpg',
    specs: {
      display: '6.78" LTPO4 AMOLED, 1264x2780, 120Hz',
      processor: 'Snapdragon 8 Gen 2',
      ram: '8GB/16GB',
      storage: '128GB/256GB',
      camera: {
        rear: '50MP main + 8MP ultrawide + 2MP macro',
        front: '16MP',
        features: ['OIS', '4K video', 'Portrait mode']
      },
      battery: '5500mAh',
      charging: '100W SuperVOOC',
      os: 'OxygenOS 14 (Android 14)',
      weight: '207g',
      dimensions: '163.3 x 75.3 x 8.8 mm',
      colors: ['Iron Gray', 'Cool Blue'],
      features: ['IP64', 'Alert Slider', 'Fast charging', 'Gaming mode']
    },
    rating: 4.4,
    reviews: 892,
    availability: 'In Stock',
    launchDate: '2024-01-23',
    category: 'flagship'
  },
  {
    id: 'samsung-galaxy-a55',
    name: 'Galaxy A55 5G',
    brand: 'Samsung',
    price: 32999,
    currency: 'INR',
    image: '/images/galaxy-a55.jpg',
    specs: {
      display: '6.6" Super AMOLED, 1080x2340, 120Hz',
      processor: 'Exynos 1480',
      ram: '8GB',
      storage: '128GB/256GB',
      camera: {
        rear: '50MP main + 12MP ultrawide + 5MP macro',
        front: '32MP',
        features: ['OIS', 'Night mode', 'Portrait video']
      },
      battery: '5000mAh',
      charging: '25W fast charging',
      os: 'One UI 6.1 (Android 14)',
      weight: '213g',
      dimensions: '161.1 x 77.4 x 8.2 mm',
      colors: ['Awesome Iceblue', 'Awesome Lilac', 'Awesome Navy'],
      features: ['IP67', 'Samsung Knox', '4 years updates', 'Samsung Pay']
    },
    rating: 4.2,
    reviews: 1563,
    availability: 'In Stock',
    launchDate: '2024-03-11',
    category: 'mid-range'
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    brand: 'Apple',
    price: 79900,
    currency: 'INR',
    image: '/images/iphone-15.jpg',
    specs: {
      display: '6.1" Super Retina XDR OLED, 1179x2556, 60Hz',
      processor: 'A16 Bionic',
      ram: '6GB',
      storage: '128GB/256GB/512GB',
      camera: {
        rear: '48MP main + 12MP ultrawide',
        front: '12MP',
        features: ['OIS', 'Night mode', 'Portrait mode', 'Action mode']
      },
      battery: '3349mAh',
      charging: '20W wired, 15W MagSafe',
      os: 'iOS 17',
      weight: '171g',
      dimensions: '147.6 x 71.6 x 7.80 mm',
      colors: ['Pink', 'Yellow', 'Green', 'Blue', 'Black'],
      features: ['IP68', 'Face ID', 'Dynamic Island', 'USB-C']
    },
    rating: 4.5,
    reviews: 2341,
    availability: 'In Stock',
    launchDate: '2023-09-22',
    category: 'flagship'
  },
  {
    id: 'redmi-note-13-pro',
    name: 'Redmi Note 13 Pro',
    brand: 'Xiaomi',
    price: 24999,
    currency: 'INR',
    image: '/images/redmi-note-13-pro.jpg',
    specs: {
      display: '6.67" AMOLED, 1220x2712, 120Hz',
      processor: 'Snapdragon 7s Gen 2',
      ram: '8GB/12GB',
      storage: '128GB/256GB',
      camera: {
        rear: '200MP main + 8MP ultrawide + 2MP macro',
        front: '16MP',
        features: ['OIS', '4K video', 'Night mode', 'Pro mode']
      },
      battery: '5100mAh',
      charging: '67W Turbo charging',
      os: 'MIUI 14 (Android 13)',
      weight: '187g',
      dimensions: '161.15 x 74.24 x 7.98 mm',
      colors: ['Midnight Black', 'Aurora Purple', 'Ocean Blue'],
      features: ['IP54', 'IR blaster', '3.5mm jack', 'Stereo speakers']
    },
    rating: 4.1,
    reviews: 1876,
    availability: 'In Stock',
    launchDate: '2024-01-04',
    category: 'budget'
  },
  {
    id: 'vivo-v30',
    name: 'Vivo V30',
    brand: 'Vivo',
    price: 33999,
    currency: 'INR',
    image: '/images/vivo-v30.jpg',
    specs: {
      display: '6.78" AMOLED, 1080x2400, 120Hz',
      processor: 'Snapdragon 7 Gen 3',
      ram: '8GB/12GB',
      storage: '128GB/256GB',
      camera: {
        rear: '50MP main + 50MP ultrawide',
        front: '50MP',
        features: ['OIS', 'Aura Light', 'Portrait mode', 'Night mode']
      },
      battery: '5000mAh',
      charging: '80W FlashCharge',
      os: 'Funtouch OS 14 (Android 14)',
      weight: '186g',
      dimensions: '164.36 x 75.1 x 7.45 mm',
      colors: ['Peacock Green', 'Noble Black', 'Waving Aqua'],
      features: ['IP54', 'In-display fingerprint', 'Dual SIM', '5G']
    },
    rating: 4.0,
    reviews: 743,
    availability: 'In Stock',
    launchDate: '2024-02-22',
    category: 'camera-focused'
  },
  {
    id: 'poco-x6-pro',
    name: 'POCO X6 Pro',
    brand: 'POCO',
    price: 26999,
    currency: 'INR',
    image: '/images/poco-x6-pro.jpg',
    specs: {
      display: '6.67" AMOLED, 1220x2712, 120Hz',
      processor: 'MediaTek Dimensity 8300-Ultra',
      ram: '8GB/12GB',
      storage: '256GB/512GB',
      camera: {
        rear: '64MP main + 8MP ultrawide + 2MP macro',
        front: '16MP',
        features: ['OIS', '4K video', 'Night mode', 'Pro mode']
      },
      battery: '5000mAh',
      charging: '67W Turbo charging',
      os: 'HyperOS (Android 14)',
      weight: '190g',
      dimensions: '160.45 x 74.34 x 8.25 mm',
      colors: ['Racing Grey', 'Spectrum Blue'],
      features: ['IP54', 'Gaming mode', 'Liquid cooling', 'Stereo speakers']
    },
    rating: 4.2,
    reviews: 1124,
    availability: 'In Stock',
    launchDate: '2024-01-11',
    category: 'gaming'
  },
  {
    id: 'nothing-phone-2a',
    name: 'Nothing Phone (2a)',
    brand: 'Nothing',
    price: 23999,
    currency: 'INR',
    image: '/images/nothing-phone-2a.jpg',
    specs: {
      display: '6.7" AMOLED, 1080x2412, 120Hz',
      processor: 'MediaTek Dimensity 7200 Pro',
      ram: '8GB/12GB',
      storage: '128GB/256GB',
      camera: {
        rear: '50MP main + 50MP ultrawide',
        front: '32MP',
        features: ['OIS', 'Night mode', 'Portrait mode', 'Glyph Interface']
      },
      battery: '5000mAh',
      charging: '45W Nothing Power',
      os: 'Nothing OS 2.5 (Android 14)',
      weight: '190g',
      dimensions: '161.74 x 76.32 x 8.55 mm',
      colors: ['White', 'Black'],
      features: ['IP54', 'Glyph Interface', 'Transparent design', 'Fast charging']
    },
    rating: 4.3,
    reviews: 567,
    availability: 'In Stock',
    launchDate: '2024-03-05',
    category: 'mid-range'
  },
  {
    id: 'realme-gt-6t',
    name: 'Realme GT 6T',
    brand: 'Realme',
    price: 30999,
    currency: 'INR',
    image: '/images/realme-gt-6t.jpg',
    specs: {
      display: '6.78" LTPO AMOLED, 1264x2780, 120Hz',
      processor: 'Snapdragon 7+ Gen 3',
      ram: '8GB/12GB',
      storage: '128GB/256GB',
      camera: {
        rear: '50MP main + 8MP ultrawide',
        front: '32MP',
        features: ['OIS', '4K video', 'Night mode', 'Portrait mode']
      },
      battery: '5500mAh',
      charging: '120W SuperDart charging',
      os: 'Realme UI 5.0 (Android 14)',
      weight: '199g',
      dimensions: '162.95 x 75.8 x 8.65 mm',
      colors: ['Fluid Silver', 'Razor Green'],
      features: ['IP65', 'Gaming mode', 'Fast charging', 'Stereo speakers']
    },
    rating: 4.1,
    reviews: 834,
    availability: 'In Stock',
    launchDate: '2024-05-22',
    category: 'gaming'
  },
  {
    id: 'oppo-reno-11',
    name: 'Oppo Reno 11',
    brand: 'Oppo',
    price: 29999,
    currency: 'INR',
    image: '/images/oppo-reno-11.jpg',
    specs: {
      display: '6.7" AMOLED, 1080x2412, 120Hz',
      processor: 'MediaTek Dimensity 7050',
      ram: '8GB',
      storage: '128GB/256GB',
      camera: {
        rear: '50MP main + 32MP portrait + 8MP ultrawide',
        front: '32MP',
        features: ['OIS', 'Portrait mode', 'Night mode', 'AI enhancement']
      },
      battery: '5000mAh',
      charging: '67W SuperVOOC',
      os: 'ColorOS 14 (Android 14)',
      weight: '182g',
      dimensions: '162.4 x 74.1 x 7.99 mm',
      colors: ['Wave Green', 'Rock Grey'],
      features: ['IP54', 'In-display fingerprint', 'Dual SIM', '5G']
    },
    rating: 4.0,
    reviews: 456,
    availability: 'In Stock',
    launchDate: '2024-01-12',
    category: 'camera-focused'
  }
];

export const getPhonesByBudget = (maxPrice: number): Phone[] => {
  return phones.filter(phone => phone.price <= maxPrice);
};

export const getPhonesByBrand = (brand: string): Phone[] => {
  return phones.filter(phone => phone.brand.toLowerCase() === brand.toLowerCase());
};

export const getPhonesByCategory = (category: string): Phone[] => {
  return phones.filter(phone => phone.category === category);
};

export const searchPhones = (query: string): Phone[] => {
  const lowercaseQuery = query.toLowerCase();
  return phones.filter(phone => 
    phone.name.toLowerCase().includes(lowercaseQuery) ||
    phone.brand.toLowerCase().includes(lowercaseQuery) ||
    phone.specs.features.some(feature => feature.toLowerCase().includes(lowercaseQuery)) ||
    phone.specs.camera.features.some(feature => feature.toLowerCase().includes(lowercaseQuery))
  );
};

export const getPhoneById = (id: string): Phone | undefined => {
  return phones.find(phone => phone.id === id);
};

export const comparePhones = (phoneIds: string[]): Phone[] => {
  return phoneIds.map(id => getPhoneById(id)).filter(Boolean) as Phone[];
};
