import React from 'react';
import { CheckCircle2, Router, ArrowRight, Phone, MessageSquare, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const handleScrollToForm = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById('form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-[92vh] md:min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ 
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCMDAfgyDX2CRWZEocHFg6gGi6yiE5Rd_hYtMcTV8zcQWPxSWixkUlHoIxBnK7Jv0y0l_FAnJf4ak_7Pwa66ojipGa3kUPGN2Tic0GgwbgFQX0-S9hYAfs4qkzTeqLv2bCnvFLAAc9knBMHNyBDsS6icKET4lIcuAumH8nhcptZcVqW5WUCLIkOtQkPLVf9hVHM-abKmtmqONRorOA0gu0CLf3aijQA7TcxvIjpyUJRcvNdWOuurk9Iog')` 
        }}
      />
      <div className="absolute inset-0 hero-gradient" />

      {/* Grid Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Copywriting */}
        <div className="lg:col-span-7 text-white space-y-6 md:space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-ping"></span>
            <span className="text-xs md:text-sm font-semibold tracking-wider uppercase flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-secondary-container" /> ƯU ĐÃI THÁNG MỚI
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-headline font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight"
          >
            Internet Cáp Quang <br />
            <span className="text-secondary-container bg-gradient-to-r from-secondary-container to-white bg-clip-text text-transparent">VNPT</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-2xl font-semibold text-white/90 leading-normal"
          >
            WiFi Siêu Mạnh • Phủ Sóng Toàn Nhà <br />
            Tốc Độ Lên Đến <span className="text-secondary-container font-extrabold underline decoration-secondary-container">1Gbps</span>
          </motion.p>

          <motion.ul 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-4 text-white/80 text-sm md:text-base font-medium"
          >
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-5.5 h-5.5 text-secondary-container shrink-0" strokeWidth={2.5} />
              <span>Truyền hình MyTV hơn 180+ kênh đặc sắc chuẩn HD/4K</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-5.5 h-5.5 text-secondary-container shrink-0" strokeWidth={2.5} />
              <span>Miễn phí lắp đặt & Modem WiFi 6 thế hệ mới cao cấp nhất</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle2 className="w-5.5 h-5.5 text-secondary-container shrink-0" strokeWidth={2.5} />
              <span>Tặng thêm từ 1 - 3 tháng cước khi tham gia trả trước</span>
            </li>
          </motion.ul>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <a 
              id="hero-register-btn"
              href="#form"
              onClick={handleScrollToForm}
              className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-full font-bold text-base md:text-lg flex items-center justify-center gap-2 transition-all duration-300 hover:scale-103 hover:shadow-xl hover:shadow-secondary-container/20 active:scale-97"
            >
              ĐĂNG KÝ NGAY <ArrowRight className="w-5 h-5" />
            </a>
            <button 
              id="hero-consult-btn"
              onClick={(e) => {
                handleScrollToForm(e as any);
                const nameInput = document.getElementsByName('fullName')[0];
                if (nameInput) nameInput.focus();
              }}
              className="bg-white/10 border border-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold text-base md:text-lg transition-all duration-300 hover:bg-white/20 hover:border-white/40 active:scale-97"
            >
              NHẬN TƯ VẤN MIỄN PHÍ
            </button>
          </motion.div>
        </div>

        {/* Right Side: Glassmorphic Floating Router Badge */}
        <div className="lg:col-span-5 hidden lg:block">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-card p-8 rounded-2xl animate-float relative overflow-hidden group shadow-2xl"
          >
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary-container/20 blur-3xl rounded-full"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="p-4 bg-primary/10 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <Router className="w-14 h-14 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-headline font-bold text-2xl text-white mb-2">WiFi 6 Mesh</h3>
              <p className="text-white/80 text-sm md:text-base leading-relaxed mb-6 px-4">
                Công nghệ chuyển vùng liền mạch (Seamless Roaming), không lo rớt mạng khi di chuyển giữa các phòng, các tầng trong nhà.
              </p>
              
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden mb-4">
                <div className="w-4/5 h-full bg-secondary-container rounded-full animate-pulse"></div>
              </div>
              
              <span className="text-secondary-container font-semibold text-sm tracking-wide uppercase flex items-center gap-1">
                ⚡ Tối ưu trải nghiệm Gaming & Work
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
