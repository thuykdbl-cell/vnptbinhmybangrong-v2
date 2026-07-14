import { Zap, Wifi, Tv, Eye, ShieldAlert, Headphones } from 'lucide-react';
import { motion } from 'motion/react';

export default function BentoGrid() {
  const items = [
    {
      id: 'bento-speed',
      icon: Zap,
      title: 'Tốc độ đỉnh cao 1Gbps',
      desc: 'Trải nghiệm cáp quang công nghệ XGS-PON hiện đại nhất, không giật lag khi tải file lớn hay livestream 4K/8K cực mượt.',
      colSpan: 'md:col-span-2',
      bgClass: 'bg-white text-on-surface border border-gray-100',
      iconColor: 'text-primary bg-primary/5',
    },
    {
      id: 'bento-mesh',
      icon: Wifi,
      title: 'Mesh WiFi 6',
      desc: 'Phủ sóng xuyên tường siêu việt, kết nối mượt mà và tự động chuyển vùng tại mọi ngóc ngách trong ngôi nhà rộng lớn của bạn.',
      colSpan: 'md:col-span-1',
      bgClass: 'bg-primary text-white shadow-lg shadow-primary/20',
      iconColor: 'text-white bg-white/10',
    },
    {
      id: 'bento-mytv',
      icon: Tv,
      title: 'MyTV Đỉnh cao',
      desc: 'Thư viện phim bom tấn Hollywood cùng hơn 180 kênh truyền hình trong nước và quốc tế chất lượng siêu nét Full HD/4K.',
      colSpan: 'md:col-span-1',
      bgClass: 'bg-white text-on-surface border border-gray-100',
      iconColor: 'text-primary bg-primary/5',
    },
    {
      id: 'bento-camera',
      icon: Eye,
      title: 'AI Camera',
      desc: 'Hệ thống giám sát thông minh, nhận diện khuôn mặt người quen/lạ bằng trí tuệ nhân tạo và cảnh báo an ninh tức thì qua smartphone.',
      colSpan: 'md:col-span-1',
      bgClass: 'bg-surface-container-high text-on-surface border border-gray-200/40',
      iconColor: 'text-primary bg-primary/5',
    },
    {
      id: 'bento-family',
      icon: ShieldAlert,
      title: 'Family Safe',
      desc: 'Bảo vệ trẻ em khỏi mọi nội dung độc hại trên Internet, dễ dàng lên lịch quản lý thời gian sử dụng thiết bị hiệu quả và khoa học.',
      colSpan: 'md:col-span-1',
      bgClass: 'bg-white text-on-surface border border-gray-100',
      iconColor: 'text-primary bg-primary/5',
    },
    {
      id: 'bento-support',
      icon: Headphones,
      title: 'Lắp đặt 24h & Hỗ trợ trọn đời',
      desc: 'Đội ngũ kỹ thuật viên lành nghề tại chi nhánh Bình Mỹ cam kết hoàn tất thủ tục lắp đặt nhanh chóng trong vòng 24 giờ và bảo trì, hỗ trợ miễn phí trọn đời dịch vụ.',
      colSpan: 'md:col-span-2',
      bgClass: 'bg-secondary-fixed text-on-secondary-fixed border border-secondary-container/20',
      iconColor: 'text-primary bg-primary/10',
    }
  ];

  return (
    <section id="why-choose-vnpt" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-16 space-y-3">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight font-headline">
            Tại sao nên chọn VNPT?
          </h2>
          <div className="w-16 h-1 bg-secondary-container mx-auto rounded-full"></div>
          <p className="text-on-surface-variant text-sm md:text-base max-w-xl mx-auto">
            Nhà mạng viễn thông hàng đầu Việt Nam cung cấp giải pháp toàn diện, bảo mật và dịch vụ chăm sóc khách hàng tận tâm nhất.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                id={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${item.colSpan} ${item.bgClass}`}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.iconColor}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                  <p className="text-sm md:text-base opacity-90 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
