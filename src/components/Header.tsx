import { useState, useEffect } from 'react';
import { Search, Globe, Menu, X, PhoneCall } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'FiberVNN', href: '#fiber' },
    { label: 'MyTV', href: '#mytv' },
    { label: 'WiFi Mesh', href: '#wifi' },
    { label: 'AI Camera', href: '#camera' },
    { label: 'GreenNet', href: '#green' },
    { label: 'Family Safe', href: '#family' },
  ];

  return (
    <header
      id="header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-gray-200/50 shadow-md py-3'
          : 'bg-white/70 backdrop-blur-md border-b border-white/40 shadow-sm py-4'
      }`}
    >
      <nav className="flex justify-between items-center w-full px-6 max-w-7xl mx-auto h-14 md:h-16">
        {/* Logo */}
        <a
          id="logo-link"
          href="#"
          className="flex items-center gap-2 font-sans font-bold text-lg md:text-xl text-primary transition-transform duration-200 hover:scale-102"
        >
          <Globe className="w-8 h-8 text-primary" strokeWidth={2.5} />
          <span className="tracking-tight uppercase">VNPT Bình Mỹ</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              id={`nav-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
              href={item.href}
              className="text-on-surface-variant font-medium text-[15px] transition-colors duration-200 hover:text-primary relative py-2 group"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Right Navigation Controls */}
        <div className="flex items-center gap-3 md:gap-4">
          <button
            id="search-btn"
            aria-label="Tìm kiếm"
            className="p-2 text-on-surface-variant hover:text-primary transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Search className="w-5 h-5" />
          </button>

          <a
            id="register-navbar-btn"
            href="#form"
            className="bg-primary text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:bg-primary-container hover:shadow-lg hover:shadow-primary/20 active:scale-98"
          >
            Đăng ký ngay
          </a>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-on-surface-variant hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {isMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-xl transition-all duration-300 animate-in fade-in slide-in-from-top-4"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {menuItems.map((item) => (
              <a
                key={item.label}
                id={`mobile-nav-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-on-surface-variant font-medium text-base py-2.5 border-b border-gray-100 hover:text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-3">
              <a
                id="mobile-call-btn"
                href="tel:0913099000"
                className="flex items-center justify-center gap-2 border border-primary text-primary py-3 rounded-xl font-semibold text-sm"
              >
                <PhoneCall className="w-4 h-4" />
                Hotline: 0913 099 000
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
