import { useState } from 'react';
import { ClipboardList, Headphones, MapPin, Wrench, BadgeCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProcessSection() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const steps = [
    {
      stepNum: 1,
      icon: ClipboardList,
      title: 'Đăng ký',
      desc: 'Liên hệ Hotline hoặc điền form thông tin nhanh gọn trên website.',
    },
    {
      stepNum: 2,
      icon: Headphones,
      title: 'Tư vấn',
      desc: 'Điện thoại viên liên hệ lại lập tức để giúp bạn chọn gói cước tối ưu nhất.',
    },
    {
      stepNum: 3,
      icon: MapPin,
      title: 'Khảo sát',
      desc: 'Kỹ thuật viên kiểm tra hạ tầng dây cáp thực tế tại nhà trong 1 giờ.',
    },
    {
      stepNum: 4,
      icon: Wrench,
      title: 'Lắp đặt',
      desc: 'Tiến hành kéo cáp, cài đặt modem wifi thế hệ mới và đo kiểm tín hiệu.',
    },
    {
      stepNum: 5,
      icon: BadgeCheck,
      title: 'Bàn giao',
      desc: 'Hướng dẫn sử dụng các thiết bị, ứng dụng MyTV và ký biên bản nghiệm thu.',
    }
  ];

  return (
    <section id="process" className="py-20 md:py-28 bg-white overflow-hidden px-6">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-20 space-y-3">
          <span className="text-primary font-bold text-sm uppercase tracking-widest bg-primary/5 px-4 py-1.5 rounded-full inline-block">
            TIẾN TRÌNH DỊCH VỤ
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight font-headline">
            Quy Trình Lắp Đặt 5 Bước
          </h2>
          <p className="text-on-surface-variant text-sm md:text-base max-w-lg mx-auto">
            Nhanh chóng - Chuyên nghiệp - Hiệu quả, bàn giao nhanh đường truyền tốc độ cao trong ngày.
          </p>
        </div>

        {/* Steps Layout */}
        <div className="relative">
          {/* Horizontal line for desktop */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 hidden lg:block -z-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8 justify-center relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              const isHovered = hoveredStep === step.stepNum;
              
              return (
                <motion.div
                  key={step.stepNum}
                  id={`process-step-${step.stepNum}`}
                  onMouseEnter={() => setHoveredStep(step.stepNum)}
                  onMouseLeave={() => setHoveredStep(null)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col items-center text-center space-y-5 flex-1 relative group cursor-pointer"
                >
                  {/* Step bubble with hover glow */}
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-lg font-bold transition-all duration-300 ring-8 relative z-20 ${
                      isHovered
                        ? 'bg-primary text-white ring-primary/20 scale-110 shadow-lg shadow-primary/25'
                        : 'bg-primary text-white ring-white shadow-md'
                    }`}
                  >
                    <span className="absolute -top-3 right-0 w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-extrabold flex items-center justify-center shadow-sm">
                      {step.stepNum}
                    </span>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div className="space-y-2 px-2 relative z-10">
                    <h4 className={`font-bold text-lg md:text-xl transition-colors duration-200 ${
                      isHovered ? 'text-primary' : 'text-on-surface'
                    }`}>
                      {step.title}
                    </h4>
                    <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Vertical connector helper on mobile */}
                  {index < steps.length - 1 && (
                    <div className="absolute bottom-[-3rem] left-1/2 -translate-x-1/2 w-0.5 h-10 bg-gray-100 md:hidden"></div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
