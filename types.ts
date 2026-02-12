
export interface PriceRecord {
  id: string;
  itemName: string;
  category: string;
  price: number;
  previousPrice: number;
  globalPrice: number; // السعر العالمي المرجعي (بالريال اليمني للمقارنة)
  unit: string;
  district: string;
  updatedAt: string;
  trend: 'up' | 'down' | 'stable';
  imageUrl?: string;
  dealerId?: string; 
  origin?: string;    // منشأ السلعة (محلي، مستورد)
  quality?: string;   // درجة الجودة
}

export interface Dealer {
  id: string;
  name: string;
  type: 'تجزئة' | 'جملة' | 'بقالة حارة'; 
  district: string;
  address: string;
  phone: string;
  isVerified: boolean;
  rating: number;
  imageUrl?: string;
  locationUrl: string;
}

export interface District {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}
