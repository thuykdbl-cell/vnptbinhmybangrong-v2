import { useState } from 'react';
import { Check, Wifi, Award, Tag, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PACKAGES } from '../data';
import { Package } from '../types';

interface PricingSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export default function PricingSection({ onSelectPackage }: PricingSectionProps) {
  const [activeTab, setActiveTab] = useState<'basic' | 'mesh'>('basic');

  const filteredPackages = PACKAGES.filter((pkg) => 
    activeTab === 'basic' ? !pkg.isMesh : pkg.isMesh
  );

  const handleSelect = (pkgName: string) => {
    onSelectPackage(pkgName);
    // Smooth scroll to the lead form
    const formElement = document.getElementById('form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="fiber" className="py-20 md:py-28 bg-surface-container-low px-6">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12 space-y-3">
          <span className="text-primary font-bold text-sm uppercase tracking-widest bg-primary/5 px-4 py-1.5 rounded-full inline-block">
            BẢNG GIÁ DỊCH VỤ
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight font-headline">
            Gói Cước Ưu Đãi Nhất
          </h2>
          <p className="text-on-surface-variant text-sm md:text-base">
            Băng thông cực khủng dành riêng cho khách hàng tại khu vực Bình Mỹ, Ninh Bình
          </p>

          {/* Tab buttons */}
          <div className="inline-flex p-1 bg-surface-container-high rounded-full mt-8 shadow-inner border border-gray-200/50">
            <button
              id="btn-tab-basic"
              onClick={() => setActiveTab('basic')}
              className={`px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === 'basic'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-on-surface-variant hover:text-primary hover:bg-gray-100'
              }`}
            >
              Gói Cước Cơ Bản (Home)
            </button>
            <button
              id="btn-tab-mesh"
              onClick={() => setActiveTab('mesh')}
              className={`px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === 'mesh'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-on-surface-variant hover:text-primary hover:bg-gray-100'
              }`}
            >
              <Wifi className="w-4 h-4" />
              Gói Cước Kèm WiFi Mesh
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid with Animated transitions */}
        <div className="min-h-[480px]">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg, idx) => {
                const isBestseller = pkg.badge === 'Bán chạy nhất';
                const isPopular = pkg.badge === 'Phổ biến';
                
                return (
                  <motion.div
                    key={pkg.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 15 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className={`rounded-3xl p-8 relative flex flex-col justify-between group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                      isBestseller
                        ? 'bg-white shadow-xl border-2 border-primary ring-4 ring-primary/10 z-10'
                        : isPopular
                        ? 'bg-white shadow-lg border border-secondary-container/30 ring-2 ring-secondary-container/5'
                        : 'bg-white shadow-md border border-gray-100'
                    }`}
                  >
                    {/* Badge */}
                    {pkg.badge && (
                      <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1 ${
                        isBestseller 
                          ? 'bg-primary text-white' 
                          : 'bg-secondary-container text-on-secondary-container'
                      }`}>
                        <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} /> {pkg.badge}
                      </div>
                    )}

                    <div>
                      {/* Card Header */}
                      <div className="text-center pb-6 border-b border-gray-100">
                        <h3 className={`text-lg font-bold tracking-wider uppercase mb-1 ${
                          isBestseller ? 'text-primary' : 'text-on-surface-variant'
                        }`}>
                          {pkg.name}
                        </h3>
                        <div className="flex items-baseline justify-center gap-1 mt-2">
                          <span className="text-4xl md:text-5xl font-extrabold text-primary tracking-tight">
                            {pkg.speed.split(' ')[0]}
                          </span>
                          <span className="text-on-surface-variant font-semibold text-sm">
                            {pkg.speed.split(' ')[1]}
                          </span>
                        </div>
                        {pkg.isMesh && pkg.meshCount && (
                          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container/20 text-secondary-container text-xs font-bold mt-2">
                            + {pkg.meshCount} Node Mesh WiFi 6
                          </div>
                        )}
                      </div>

                      {/* Card Features list */}
                      <ul className="space-y-4 py-8">
                        {pkg.features.map((feature, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-3">
                            <span className="p-0.5 rounded-full bg-primary/10 text-primary shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5" strokeWidth={3} />
                            </span>
                            <span className="text-sm md:text-[15px] font-medium text-on-surface-variant leading-relaxed">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Card CTA & Price */}
                    <div className="pt-6 border-t border-gray-100 text-center mt-auto">
                      <div className="mb-6 flex items-baseline justify-center gap-0.5">
                        <span className="text-2xl md:text-3xl font-extrabold text-primary">
                          {pkg.price.replace('đ', '')}
                        </span>
                        <span className="text-primary font-bold text-sm">đ</span>
                        <span className="text-xs font-bold text-on-surface-variant ml-1 uppercase">/ tháng</span>
                      </div>
                      
                      <button
                        id={`btn-select-${pkg.id}`}
                        onClick={() => handleSelect(pkg.name)}
                        className={`w-full py-4 rounded-2xl font-bold text-sm tracking-wide uppercase transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                          isBestseller
                            ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary-container'
                            : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                        }`}
                      >
                        Đăng Ký Ngay
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
