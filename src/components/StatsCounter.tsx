import React, { useState, useEffect } from 'react';
import { Users, Smile, ShieldCheck, Award } from 'lucide-react';

interface StatItemProps {
  icon: React.ComponentType<{ className?: string }>;
  targetNum: number;
  suffix: string;
  label: string;
}

function StatItem({ icon: Icon, targetNum, suffix, label }: StatItemProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = targetNum;
    if (end === 0) return;
    
    const duration = 2000; // 2 seconds
    const increment = Math.ceil(end / (duration / 50));
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [targetNum]);

  return (
    <div className="flex flex-col items-center justify-center space-y-3 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md hover:border-primary/20 hover:-translate-y-1">
      <div className="p-4 bg-primary/5 rounded-full text-primary">
        <Icon className="w-8 h-8" />
      </div>
      <div className="space-y-1 text-center">
        <div className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight">
          {count.toLocaleString()}{suffix}
        </div>
        <div className="text-xs md:text-sm font-bold text-on-surface-variant uppercase tracking-wider">
          {label}
        </div>
      </div>
    </div>
  );
}

export default function StatsCounter() {
  return (
    <section id="stats" className="py-16 md:py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <StatItem 
            icon={Users} 
            targetNum={10000} 
            suffix="+" 
            label="Khách hàng tin dùng" 
          />
          <StatItem 
            icon={Smile} 
            targetNum={99} 
            suffix="%" 
            label="Hài lòng dịch vụ" 
          />
          <StatItem 
            icon={ShieldCheck} 
            targetNum={24} 
            suffix="/7" 
            label="Hỗ trợ kỹ thuật" 
          />
          <StatItem 
            icon={Award} 
            targetNum={15} 
            suffix="+" 
            label="Năm kinh nghiệm" 
          />
        </div>
      </div>
    </section>
  );
}
