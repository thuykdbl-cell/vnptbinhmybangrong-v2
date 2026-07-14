import React from 'react';
import { Globe, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const handleScrollToId = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-surface-container-highest border-t border-gray-200 mt-16 text-on-surface">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        {/* Left Column: Brand & Copyright */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 font-sans font-bold text-xl text-primary">
            <Globe className="w-8 h-8" />
            <span className="tracking-tight uppercase">VNPT Bình Mỹ</span>
          </div>
          <p className="text-on-surface-variant text-sm font-medium leading-relaxed">
            © {new Date().getFullYear()} VNPT Bình Mỹ - Kết nối mọi lúc mọi nơi. Bản quyền thuộc về Tập đoàn Bưu chính Viễn thông Việt Nam (VNPT).
          </p>
          <div className="flex gap-4">
            <a
              id="fb-link"
              href="#"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary transition-all duration-300 hover:bg-primary hover:text-white"
            >
              <span className="font-bold text-sm">f</span>
            </a>
            <a
              id="web-link"
              href="#"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary transition-all duration-300 hover:bg-primary hover:text-white"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Dịch vụ */}
        <div className="space-y-4">
          <h4 className="font-bold text-primary uppercase tracking-wider text-sm">Dịch Vụ</h4>
          <ul className="space-y-2.5 text-sm font-medium text-on-surface-variant">
            <li>
              <a href="#fiber" onClick={(e) => handleScrollToId(e, 'fiber')} className="hover:text-primary transition-colors">
                Internet FiberVNN
              </a>
            </li>
            <li>
              <a href="#why-choose-vnpt" onClick={(e) => handleScrollToId(e, 'why-choose-vnpt')} className="hover:text-primary transition-colors">
                Truyền hình MyTV
              </a>
            </li>
            <li>
              <a href="#why-choose-vnpt" onClick={(e) => handleScrollToId(e, 'why-choose-vnpt')} className="hover:text-primary transition-colors">
                Camera AI An Ninh
              </a>
            </li>
            <li>
              <a href="#why-choose-vnpt" onClick={(e) => handleScrollToId(e, 'why-choose-vnpt')} className="hover:text-primary transition-colors">
                Giải pháp WiFi Mesh
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Hỗ trợ */}
        <div className="space-y-4">
          <h4 className="font-bold text-primary uppercase tracking-wider text-sm">Hỗ Trợ</h4>
          <ul className="space-y-2.5 text-sm font-medium text-on-surface-variant">
            <li>
              <a href="#faq" onClick={(e) => handleScrollToId(e, 'faq')} className="hover:text-primary transition-colors">
                Hướng dẫn sử dụng
              </a>
            </li>
            <li>
              <a href="#form" onClick={(e) => handleScrollToId(e, 'form')} className="hover:text-primary transition-colors">
                Đăng ký dịch vụ nhanh
              </a>
            </li>
            <li>
              <a href="#why-choose-vnpt" onClick={(e) => handleScrollToId(e, 'why-choose-vnpt')} className="hover:text-primary transition-colors">
                Kiểm tra tốc độ
              </a>
            </li>
            <li>
              <a href="#faq" onClick={(e) => handleScrollToId(e, 'faq')} className="hover:text-primary transition-colors">
                Chính sách bảo mật
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Liên hệ */}
        <div className="space-y-4">
          <h4 className="font-bold text-primary uppercase tracking-wider text-sm">Liên Hệ</h4>
          <ul className="space-y-4 text-sm font-medium text-on-surface-variant">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-on-surface">Hotline Bình Mỹ: 0913 099 000</p>
                <p className="text-xs">CSKH Toàn quốc: 0888 001 666</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span className="break-all">binhmy@vnpt.vn</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <span>774 Trần Hưng Đạo, Bình Mỹ, Ninh Bình</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
