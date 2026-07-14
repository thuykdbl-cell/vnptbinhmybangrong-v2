import { Flame, Tv, Wifi, Video, ShieldAlert, ShieldCheck } from 'lucide-react';

export default function ServiceBar() {
  const services = [
    { name: 'FiberVNN', icon: Flame, desc: 'Cáp quang siêu tốc' },
    { name: 'MyTV', icon: Tv, desc: 'Truyền hình 180+ kênh' },
    { name: 'WiFi Mesh 6', icon: Wifi, desc: 'Sóng phủ toàn nhà' },
    { name: 'Camera AI', icon: Video, desc: 'Giám sát thông minh' },
    { name: 'GreenNet', icon: ShieldCheck, desc: 'Bảo mật lướt web' },
    { name: 'Family Safe', icon: ShieldAlert, desc: 'Bảo vệ trẻ nhỏ' },
  ];

  return (
    <div id="service-bar" className="bg-white py-8 overflow-hidden border-y border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        {/* Desktop View: Interactive Flex-Grid */}
        <div className="hidden md:grid grid-cols-6 gap-6 justify-center items-center">
          {services.map((srv, index) => {
            const IconComponent = srv.icon;
            return (
              <div
                key={srv.name}
                id={`srv-bar-item-${index}`}
                className="flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-300 hover:bg-primary/5 hover:scale-105 group text-center cursor-pointer"
              >
                <div className="p-3 bg-primary/5 rounded-full text-primary mb-3 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>
                <span className="font-semibold text-on-surface text-[15px] block">{srv.name}</span>
                <span className="text-[11px] text-on-surface-variant font-medium tracking-wide block mt-0.5">{srv.desc}</span>
              </div>
            );
          })}
        </div>

        {/* Mobile View: Horizontal Scrollable Row */}
        <div className="flex md:hidden overflow-x-auto gap-6 pb-2 scrollbar-none snap-x snap-mandatory">
          {services.map((srv, index) => {
            const IconComponent = srv.icon;
            return (
              <div
                key={srv.name}
                id={`srv-bar-mob-${index}`}
                className="flex-shrink-0 flex items-center gap-3 p-3 bg-surface-container-low rounded-xl border border-gray-100 snap-center min-w-[180px]"
              >
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-semibold text-on-surface text-sm block">{srv.name}</span>
                  <span className="text-[10px] text-on-surface-variant block">{srv.desc}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
