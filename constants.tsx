
import { Category, District, PriceRecord, Dealer } from './types';

export const DISTRICTS: District[] = [
  { id: '1', name: 'السبعين' },
  { id: '2', name: 'معين' },
  { id: '3', name: 'الثورة' },
  { id: '4', name: 'التحرير' },
  { id: '5', name: 'الوحدة' },
  { id: '6', name: 'الصافية' },
  { id: '7', name: 'صنعاء القديمة' },
  { id: '8', name: 'بني الحارث' },
  { id: '9', name: 'شعوب' },
  { id: '10', name: 'آزال' },
];

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'الكل', icon: 'ShoppingBasket' },
  { id: 'grains', name: 'حبوب ودقيق', icon: 'Wheat' },
  { id: 'oils', name: 'زيوت وسمن', icon: 'Droplets' },
  { id: 'dairy', name: 'ألبان وأجبان', icon: 'Milk' },
  { id: 'meat', name: 'لحوم وأسماك', icon: 'Beef' },
  { id: 'fuel', name: 'غاز ووقود', icon: 'Flame' },
];

export const MOCK_DEALERS: Dealer[] = [
  {
    id: 'd1',
    name: 'سوبر ماركت الهدى',
    type: 'تجزئة',
    district: 'السبعين',
    address: 'شارع حدة - جوار مركز الكميم',
    phone: '777123456',
    isVerified: true,
    rating: 4.8,
    imageUrl: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?q=80&w=400&h=300&auto=format&fit=crop',
    locationUrl: '#'
  },
  {
    id: 'd2',
    name: 'بقالة البركة',
    type: 'بقالة حارة',
    district: 'معين',
    address: 'حي الدائري - زقاق رقم 5',
    phone: '771223344',
    isVerified: true,
    rating: 4.5,
    imageUrl: 'https://images.unsplash.com/photo-1601599561096-f87c95fff1e9?q=80&w=400&h=300&auto=format&fit=crop',
    locationUrl: '#'
  },
  {
    id: 'd3',
    name: 'مركز المدينة التجاري',
    type: 'تجزئة',
    district: 'الثورة',
    address: 'شارع التلفزيون',
    phone: '', // بدون رقم لاختبار حالة "غير متوفر"
    isVerified: false,
    rating: 3.9,
    imageUrl: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?q=80&w=400&h=300&auto=format&fit=crop',
    locationUrl: '#'
  },
  {
    id: 'd4',
    name: 'محلات الصمود للجملة',
    type: 'جملة',
    district: 'التحرير',
    address: 'سوق علي محسن',
    phone: '770001122',
    isVerified: true,
    rating: 4.2,
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=400&h=300&auto=format&fit=crop',
    locationUrl: '#'
  },
  {
    id: 'd5',
    name: 'بقالة حي الوحدة',
    type: 'بقالة حارة',
    district: 'الوحدة',
    address: 'حارة القادسية',
    phone: '', // بدون رقم
    isVerified: false,
    rating: 4.0,
    imageUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=400&h=300&auto=format&fit=crop',
    locationUrl: '#'
  }
];

export const MOCK_PRICES: PriceRecord[] = [
  {
    id: '1',
    itemName: 'دقيق السعيد 50 كجم',
    category: 'grains',
    price: 15500,
    previousPrice: 16000,
    globalPrice: 14200,
    unit: 'كيس',
    district: 'السبعين',
    updatedAt: '2024-05-15',
    trend: 'down',
    origin: 'محلي',
    quality: 'نخب أول',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=300&h=300&auto=format&fit=crop',
    dealerId: 'd1'
  },
  {
    id: '2',
    itemName: 'أرز بسمتي هندي 10 كجم',
    category: 'grains',
    price: 12800,
    previousPrice: 12500,
    globalPrice: 11500,
    unit: 'قطمة',
    district: 'معين',
    updatedAt: '2024-05-15',
    trend: 'up',
    origin: 'مستورد',
    quality: 'درجة ممتازة',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=300&h=300&auto=format&fit=crop',
    dealerId: 'd2'
  },
  {
    id: '3',
    itemName: 'زيت شروق 4 لتر',
    category: 'oils',
    price: 4900,
    previousPrice: 4500,
    globalPrice: 4600,
    unit: 'جالون',
    district: 'الثورة',
    updatedAt: '2024-05-14',
    trend: 'up',
    origin: 'مستورد',
    quality: 'نباتي',
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=300&h=300&auto=format&fit=crop',
    dealerId: 'd3'
  },
  {
    id: '4',
    itemName: 'حليب نيدو 2.5 كجم',
    category: 'dairy',
    price: 18200,
    previousPrice: 18200,
    globalPrice: 17500,
    unit: 'علبة',
    district: 'السبعين',
    updatedAt: '2024-05-15',
    trend: 'stable',
    origin: 'مستورد',
    quality: 'أصلي',
    imageUrl: 'https://images.unsplash.com/photo-1550583724-125581cc258b?q=80&w=300&h=300&auto=format&fit=crop',
    dealerId: 'd1'
  },
  {
    id: '5',
    itemName: 'سكر الأسرة 10 كجم',
    category: 'grains',
    price: 8500,
    previousPrice: 9000,
    globalPrice: 8200,
    unit: 'قطمة',
    district: 'التحرير',
    updatedAt: '2024-05-13',
    trend: 'down',
    origin: 'مستورد',
    quality: 'ناعم أبيض',
    imageUrl: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?q=80&w=300&h=300&auto=format&fit=crop',
    dealerId: 'd4'
  },
  {
    id: '6',
    itemName: 'صلصة الطماطم (كرتون)',
    category: 'grains',
    price: 6400,
    previousPrice: 6200,
    globalPrice: 6000,
    unit: 'كرتون',
    district: 'الوحدة',
    updatedAt: '2024-05-15',
    trend: 'up',
    origin: 'محلي',
    quality: 'طبيعي',
    imageUrl: 'https://images.unsplash.com/photo-1590779033100-9f60705a013d?q=80&w=300&h=300&auto=format&fit=crop',
    dealerId: 'd5'
  },
  {
    id: '7',
    itemName: 'غاز منزلي (أسطوانة)',
    category: 'fuel',
    price: 6500,
    previousPrice: 6500,
    globalPrice: 5500,
    unit: 'أسطوانة',
    district: 'صنعاء القديمة',
    updatedAt: '2024-05-15',
    trend: 'stable',
    origin: 'محلي',
    quality: 'رسمي',
    imageUrl: 'https://images.unsplash.com/photo-1584263343369-14b553e40247?q=80&w=300&h=300&auto=format&fit=crop'
  },
  {
    id: '8',
    itemName: 'تونة حدة (قطعة واحدة)',
    category: 'meat',
    price: 950,
    previousPrice: 850,
    globalPrice: 800,
    unit: 'علبة',
    district: 'آزال',
    updatedAt: '2024-05-15',
    trend: 'up',
    origin: 'مستورد',
    quality: 'لحم أبيض',
    imageUrl: 'https://images.unsplash.com/photo-1622322308696-22467d38396f?q=80&w=300&h=300&auto=format&fit=crop'
  }
];
