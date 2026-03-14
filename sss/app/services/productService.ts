import { Product } from '../context/AppContext';

// Mock product database
const mockProducts: Record<string, Omit<Product, 'id' | 'barcode'>> = {
  '8690504001234': {
    name: 'Çikolatalı Bisküvi',
    brand: 'Ülker',
    price: 12.50,
    ingredients: ['Buğday unu', 'Şeker', 'Kakao', 'Süt tozu', 'Yumurta', 'Palm yağı'],
    allergens: ['Gluten', 'Süt', 'Yumurta'],
    nutrition: {
      energy: '480 kcal',
      fat: '22g',
      carbs: '62g',
      protein: '7g',
      salt: '0.8g',
    },
    healthScore: 45,
    isBoycotted: false,
  },
  '8690632001234': {
    name: 'Ay Çekirdeği Yağı',
    brand: 'Yudum',
    price: 85.90,
    ingredients: ['Ayçiçeği yağı'],
    allergens: [],
    nutrition: {
      energy: '900 kcal',
      fat: '100g',
      carbs: '0g',
      protein: '0g',
      salt: '0g',
    },
    healthScore: 65,
    isBoycotted: false,
  },
  '5449000000996': {
    name: 'Coca Cola',
    brand: 'Coca Cola Company',
    price: 25.00,
    ingredients: ['Su', 'Şeker', 'Karbon dioksit', 'Renklendirici (E150d)', 'Asitlik düzenleyici'],
    allergens: [],
    nutrition: {
      energy: '180 kcal',
      fat: '0g',
      carbs: '45g',
      protein: '0g',
      salt: '0.02g',
    },
    healthScore: 25,
    isBoycotted: true,
    boycottReason: 'İsrail destekçisi firma',
  },
  '7622300441166': {
    name: 'Milka Çikolata',
    brand: 'Milka',
    price: 35.00,
    ingredients: ['Şeker', 'Kakao yağı', 'Süt tozu', 'Kakao kitlesi', 'Fındık'],
    allergens: ['Süt', 'Fındık'],
    nutrition: {
      energy: '530 kcal',
      fat: '30g',
      carbs: '57g',
      protein: '6g',
      salt: '0.3g',
    },
    healthScore: 40,
    isBoycotted: false,
  },
  '8690504040010': {
    name: 'Tam Buğday Ekmeği',
    brand: 'Uno',
    price: 18.00,
    ingredients: ['Tam buğday unu', 'Su', 'Maya', 'Tuz', 'Ayçiçeği yağı'],
    allergens: ['Gluten'],
    nutrition: {
      energy: '245 kcal',
      fat: '3g',
      carbs: '45g',
      protein: '9g',
      salt: '1.2g',
    },
    healthScore: 75,
    isBoycotted: false,
  },
};

// Boycott list
const boycottList = [
  'Coca Cola Company',
  'Pepsi',
  'Nestle',
  'Starbucks',
];

export const scanBarcode = async (barcode: string): Promise<Product | null> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  const productData = mockProducts[barcode];
  if (!productData) {
    return null;
  }

  // Check if brand is boycotted
  const isBoycotted = boycottList.includes(productData.brand);
  
  return {
    id: barcode,
    barcode,
    ...productData,
    isBoycotted,
    boycottReason: isBoycotted ? 'Boykot listesinde' : undefined,
  };
};

export const analyzeHealth = (product: Product, userAllergens: string[]): {
  hasAllergens: boolean;
  allergenMatches: string[];
  healthWarnings: string[];
  recommendations: string[];
} => {
  const allergenMatches = product.allergens.filter(allergen =>
    userAllergens.includes(allergen)
  );

  const healthWarnings: string[] = [];
  const recommendations: string[] = [];

  if (product.healthScore < 40) {
    healthWarnings.push('Düşük sağlık skoru');
  }

  if (product.nutrition.fat && parseFloat(product.nutrition.fat) > 20) {
    healthWarnings.push('Yüksek yağ içeriği');
  }

  if (product.nutrition.salt && parseFloat(product.nutrition.salt) > 1) {
    healthWarnings.push('Yüksek tuz içeriği');
  }

  if (product.ingredients.some(ing => ing.toLowerCase().includes('şeker'))) {
    healthWarnings.push('Şeker içerir');
  }

  if (product.healthScore > 60) {
    recommendations.push('Sağlıklı bir seçim');
  }

  if (allergenMatches.length === 0 && product.allergens.length > 0) {
    recommendations.push('Alerjen tercihinize uygun');
  }

  return {
    hasAllergens: allergenMatches.length > 0,
    allergenMatches,
    healthWarnings,
    recommendations,
  };
};

export const getBoycottInfo = (brand: string): { isBoycotted: boolean; reason?: string } => {
  const isBoycotted = boycottList.includes(brand);
  return {
    isBoycotted,
    reason: isBoycotted ? 'Bu marka boykot listesinde' : undefined,
  };
};

// OCR Price Reading simulation
export const readPriceFromImage = async (imageData: string): Promise<number | null> => {
  // Simulate OCR processing
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock price detection (random price between 5-100 TL)
  const mockPrice = Math.floor(Math.random() * 95) + 5 + (Math.random() * 0.99);
  return Math.round(mockPrice * 100) / 100;
};
