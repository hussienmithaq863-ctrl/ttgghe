
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PriceFilter from './components/PriceFilter';
import PriceCard from './components/PriceCard';
import PriceChart from './components/PriceChart';
import CompareTool from './components/CompareTool';
import ReportModal from './components/ReportModal';
import LoginModal from './components/LoginModal';
import ProductDetailsModal from './components/ProductDetailsModal';
import DealerDetailsModal from './components/DealerDetailsModal';
import CurrencyMarquee from './components/CurrencyMarquee';
import Footer from './components/Footer';
import PricesPage from './components/PricesPage';
import DealersPage from './components/DealersPage';
import StatsSection from './components/StatsSection';
import NotificationsPanel from './components/NotificationsPanel';
import { MOCK_PRICES } from './constants';
import { PriceRecord, Dealer } from './types';
import { TrendingDown, Package, Activity, ArrowLeft, Store, Sparkles, BarChart3, Repeat } from 'lucide-react';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'prices' | 'dealers'>('home');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<PriceRecord | null>(null);
  const [selectedDealer, setSelectedDealer] = useState<Dealer | null>(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleReportClick = () => {
    if (!isLoggedIn) {
      setIsLoginModalOpen(true);
    } else {
      setIsReportModalOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setIsLoginModalOpen(false);
    setIsReportModalOpen(true);
  };

  const filteredPrices = useMemo(() => {
    let result = MOCK_PRICES.filter(price => {
      const matchDistrict = selectedDistrict === 'all' || price.district === selectedDistrict;
      const matchCategory = selectedCategory === 'all' || price.category === selectedCategory;
      const matchSearch = price.itemName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchDistrict && matchCategory && matchSearch;
    });

    if (sortBy === 'cheapest') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'expensive') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'newest') result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    
    return result;
  }, [selectedDistrict, selectedCategory, searchQuery, sortBy]);

  const renderHome = () => (
    <div className="space-y-32 animate-in fade-in duration-1000">
      <Hero 
        searchQuery={searchQuery} 
        setSearchQuery={(val) => { setSearchQuery(val); setCurrentPage('prices'); }} 
        onReportClick={handleReportClick}
      />

      {/* Floating Action Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-24 relative z-20">
        {[
          { label: 'سلعة غذائية', value: MOCK_PRICES.length, icon: Package, color: 'text-primary-600', bg: 'bg-primary-50 dark:bg-primary-900/10' },
          { label: 'تجار معتمدين', value: 'دليل شامل', icon: Store, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/10', action: () => setCurrentPage('dealers') },
          { label: 'حالة السوق', value: 'مستقر', icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/10' },
        ].map((stat, i) => (
          <div 
            key={i} 
            onClick={stat.action}
            className={`glass-card p-10 rounded-5xl shadow-2xl shadow-primary-500/5 flex items-center gap-8 transition-all duration-500 hover:-translate-y-2 border border-white/50 dark:border-slate-700/50 ${stat.action ? 'cursor-pointer hover:bg-white dark:hover:bg-slate-800' : ''}`}
          >
            <div className={`w-20 h-20 ${stat.bg} ${stat.color} rounded-[2rem] flex items-center justify-center shrink-0`}>
              <stat.icon size={36} />
            </div>
            <div className="space-y-1 text-right">
              <div className="text-xs font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
              <div className="text-3xl font-black text-slate-900 dark:text-white leading-tight">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <section className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-600 text-[10px] font-black uppercase tracking-widest">
              <Sparkles size={14} /> مختارات اليوم
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">السلع الأكثر مراقبة</h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium max-w-xl text-lg">تحديثات لحظية لأهم السلع الأساسية التي تهم البيت اليمني.</p>
          </div>
          <button 
            onClick={() => setCurrentPage('prices')}
            className="group flex items-center gap-3 bg-white dark:bg-slate-800 px-8 py-5 rounded-3xl font-black text-slate-900 dark:text-white shadow-xl hover:shadow-primary-500/10 transition-all active:scale-95 border border-slate-100 dark:border-slate-700"
          >
            استكشف كافة السلع
            <ArrowLeft size={20} className="group-hover:-translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 px-4">
          {MOCK_PRICES.slice(0, 4).map((price) => (
            <div key={price.id} onClick={() => setSelectedProduct(price)} className="cursor-pointer">
              <PriceCard price={price} />
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 px-4 pb-20">
        <div className="glass-card p-12 rounded-5xl border border-white/50 dark:border-slate-700/50 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 space-y-10">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                   <BarChart3 className="text-primary-600" /> تحليل البيانات
                </h3>
                <p className="text-slate-500 font-bold text-sm">متوسط تغير الأسعار في الـ 30 يوماً الماضية</p>
              </div>
              <div className="px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 text-[10px] font-black rounded-full uppercase tracking-widest animate-pulse">مباشر</div>
            </div>
            <PriceChart />
          </div>
        </div>

        <div className="glass-card p-12 rounded-5xl border border-white/50 dark:border-slate-700/50 shadow-2xl relative overflow-hidden group">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          <div className="relative z-10 space-y-10">
             <div className="space-y-1">
                <h3 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                   <Repeat className="text-emerald-600" /> مقارنة المديريات
                </h3>
                <p className="text-slate-500 font-bold text-sm">قارن الأسعار بين مناطق صنعاء المختلفة بذكاء</p>
              </div>
            <CompareTool />
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary-500 selection:text-white">
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        onReportClick={handleReportClick}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onNavigate={setCurrentPage}
        currentPage={currentPage}
      />
      
      <CurrencyMarquee />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {currentPage === 'home' ? (
          renderHome()
        ) : currentPage === 'prices' ? (
          <PricesPage 
            prices={filteredPrices}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedDistrict={selectedDistrict}
            setSelectedDistrict={setSelectedDistrict}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onProductClick={setSelectedProduct}
          />
        ) : (
          <DealersPage onDealerClick={setSelectedDealer} />
        )}
      </main>

      <Footer />
      
      <ReportModal 
        isOpen={isReportModalOpen} 
        onClose={() => setIsReportModalOpen(false)} 
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <ProductDetailsModal 
        price={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <DealerDetailsModal 
        dealer={selectedDealer}
        onClose={() => setSelectedDealer(null)}
      />
    </div>
  );
};

export default App;
