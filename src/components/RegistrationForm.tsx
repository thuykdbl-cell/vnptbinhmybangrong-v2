import React, { useState, useEffect } from 'react';
import { Check, ClipboardCheck, Sparkles, X, Clock, HelpCircle } from 'lucide-react';
import { PACKAGES } from '../data';
import { Registration } from '../types';

interface RegistrationFormProps {
  selectedPackageName: string;
}

export default function RegistrationForm({ selectedPackageName }: RegistrationFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    address: '',
    selectedPackage: 'HOME 2 (500 Mbps)',
    additionalServices: [] as string[],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successTicket, setSuccessTicket] = useState<Registration | null>(null);
  const [myHistory, setMyHistory] = useState<Registration[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  // Sync selected package from parent component
  useEffect(() => {
    if (selectedPackageName) {
      // Find matching option text
      const pkg = PACKAGES.find((p) => p.name === selectedPackageName);
      if (pkg) {
        setFormData((prev) => ({
          ...prev,
          selectedPackage: `${pkg.name} (${pkg.speed})`,
        }));
      }
    }
  }, [selectedPackageName]);

  // Load local submission history on mount
  useEffect(() => {
    const saved = localStorage.getItem('vnpt_bm_registrations');
    if (saved) {
      try {
        setMyHistory(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleCheckboxChange = (serviceName: string) => {
    setFormData((prev) => {
      const exists = prev.additionalServices.includes(serviceName);
      const nextServices = exists
        ? prev.additionalServices.filter((s) => s !== serviceName)
        : [...prev.additionalServices, serviceName];
      return { ...prev, additionalServices: nextServices };
    });
  };

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Vui lòng nhập họ và tên';
    }
    if (!formData.phoneNumber.trim()) {
      nextErrors.phoneNumber = 'Vui lòng nhập số điện thoại';
    } else if (!/^(0[3|5|7|8|9])([0-9]{8})$/.test(formData.phoneNumber.replace(/\s+/g, ''))) {
      nextErrors.phoneNumber = 'Số điện thoại không hợp lệ (10 chữ số)';
    }
    if (!formData.address.trim()) {
      nextErrors.address = 'Vui lòng nhập địa chỉ lắp đặt chi tiết tại Bình Mỹ';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Generate random Ticket id
    const ticketId = 'VNPT-BM-' + Math.floor(100000 + Math.random() * 900000);
    const newReg: Registration = {
      id: ticketId,
      fullName: formData.fullName,
      phoneNumber: formData.phoneNumber,
      address: formData.address,
      selectedPackage: formData.selectedPackage,
      additionalServices: formData.additionalServices,
      createdAt: new Date().toLocaleString('vi-VN'),
      status: 'pending',
    };

    const nextHistory = [newReg, ...myHistory];
    setMyHistory(nextHistory);
    localStorage.setItem('vnpt_bm_registrations', JSON.stringify(nextHistory));
    setSuccessTicket(newReg);

    // Reset some form fields
    setFormData((prev) => ({
      ...prev,
      fullName: '',
      phoneNumber: '',
      address: '',
    }));
  };

  const handleCancelTicket = (id: string) => {
    const updated = myHistory.map((reg) => {
      if (reg.id === id) {
        return { ...reg, status: 'cancelled' as const };
      }
      return reg;
    });
    setMyHistory(updated);
    localStorage.setItem('vnpt_bm_registrations', JSON.stringify(updated));
  };

  return (
    <section id="form" className="py-20 md:py-28 bg-primary-container/5 relative overflow-hidden px-6">
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/10 blur-[100px] rounded-full"></div>
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-secondary-container/10 blur-[100px] rounded-full"></div>

      <div className="max-w-2xl mx-auto relative z-10">
        <div className="glass-card p-8 md:p-10 rounded-3xl shadow-2xl bg-white/80 border border-white/50 backdrop-blur-md">
          {/* Form Header */}
          <div className="text-center mb-8 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/10 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Khuyến mãi lắp đặt mới
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-primary tracking-tight font-headline">
              Đăng Ký Tư Vấn Miễn Phí
            </h2>
            <p className="text-on-surface-variant text-sm md:text-base font-medium">
              Nhận ngay ưu đãi tặng tới 3 tháng cước và giảm 50% phí lắp đặt dịch vụ hôm nay!
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Họ tên */}
              <div className="space-y-2">
                <label className="text-xs md:text-sm font-bold text-on-surface-variant ml-1 uppercase tracking-wide">
                  Họ và tên <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Nguyễn Văn A"
                  className={`w-full bg-white/70 border rounded-2xl px-4 py-3.5 text-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.fullName ? 'border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-primary focus:bg-white'
                  }`}
                />
                {errors.fullName && <p className="text-xs text-red-500 font-semibold ml-1">{errors.fullName}</p>}
              </div>

              {/* Số điện thoại */}
              <div className="space-y-2">
                <label className="text-xs md:text-sm font-bold text-on-surface-variant ml-1 uppercase tracking-wide">
                  Số điện thoại <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="0913 099 000"
                  className={`w-full bg-white/70 border rounded-2xl px-4 py-3.5 text-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.phoneNumber ? 'border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-primary focus:bg-white'
                  }`}
                />
                {errors.phoneNumber && <p className="text-xs text-red-500 font-semibold ml-1">{errors.phoneNumber}</p>}
              </div>
            </div>

            {/* Địa chỉ */}
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-on-surface-variant ml-1 uppercase tracking-wide">
                Địa chỉ lắp đặt (Bình Mỹ) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Số nhà, tên đường, thôn, ấp, Bình Mỹ, Ninh Bình..."
                className={`w-full bg-white/70 border rounded-2xl px-4 py-3.5 text-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-primary/20 ${
                  errors.address ? 'border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-primary focus:bg-white'
                }`}
              />
              {errors.address && <p className="text-xs text-red-500 font-semibold ml-1">{errors.address}</p>}
            </div>

            {/* Gói cước */}
            <div className="space-y-2">
              <label className="text-xs md:text-sm font-bold text-on-surface-variant ml-1 uppercase tracking-wide">
                Gói cước quan tâm
              </label>
              <select
                name="selectedPackage"
                value={formData.selectedPackage}
                onChange={handleInputChange}
                className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3.5 text-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                {PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={`${pkg.name} (${pkg.speed})`}>
                    {pkg.name} ({pkg.speed}) - {pkg.price}/tháng
                  </option>
                ))}
              </select>
            </div>

            {/* Dịch vụ bổ sung */}
            <div className="space-y-3">
              <label className="text-xs md:text-sm font-bold text-on-surface-variant ml-1 uppercase tracking-wide block">
                Dịch vụ bổ sung (Tích chọn nếu cần)
              </label>
              <div className="flex flex-wrap gap-4 pt-1">
                {['Truyền hình MyTV', 'AI Camera', 'WiFi Mesh'].map((service) => {
                  const isChecked = formData.additionalServices.includes(service);
                  return (
                    <label
                      key={service}
                      className={`inline-flex items-center gap-2 px-4 py-3 rounded-2xl border text-sm font-semibold cursor-pointer transition-all duration-200 ${
                        isChecked
                          ? 'border-primary bg-primary/5 text-primary shadow-sm'
                          : 'border-gray-200 bg-white/50 text-on-surface-variant hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleCheckboxChange(service)}
                        className="hidden"
                      />
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                        isChecked ? 'border-primary bg-primary text-white' : 'border-gray-300 bg-white'
                      }`}>
                        {isChecked && <Check className="w-3 h-3" strokeWidth={3} />}
                      </div>
                      <span>{service}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="submit-registration-btn"
              type="submit"
              className="w-full py-4.5 bg-primary hover:bg-primary-container text-white rounded-2xl font-bold text-base shadow-xl shadow-primary/20 hover:shadow-2xl hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 uppercase tracking-wide cursor-pointer"
            >
              Đăng ký lắp đặt ngay
            </button>
          </form>

          {/* User History collapsible panel */}
          {myHistory.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-100">
              <button
                id="toggle-history-btn"
                onClick={() => setShowHistory(!showHistory)}
                className="w-full flex items-center justify-between text-sm font-bold text-primary hover:underline uppercase tracking-wide"
              >
                <span>Yêu cầu đăng ký của bạn ({myHistory.length})</span>
                <span>{showHistory ? 'Thu gọn ▲' : 'Xem chi tiết ▼'}</span>
              </button>

              {showHistory && (
                <div id="history-panel" className="mt-4 space-y-4 max-h-60 overflow-y-auto pr-1">
                  {myHistory.map((reg) => (
                    <div
                      key={reg.id}
                      className="p-4 bg-gray-50/80 rounded-2xl border border-gray-100 space-y-3 shadow-sm relative overflow-hidden"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <div className="font-bold text-sm text-primary">{reg.id}</div>
                          <div className="text-[11px] text-on-surface-variant font-semibold flex items-center gap-1 mt-0.5">
                            <Clock className="w-3.5 h-3.5" /> {reg.createdAt}
                          </div>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          reg.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : reg.status === 'cancelled'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {reg.status === 'pending' ? 'Chờ liên hệ' : reg.status === 'cancelled' ? 'Đã hủy' : 'Đã lắp đặt'}
                        </span>
                      </div>
                      
                      <div className="text-xs space-y-1 text-on-surface-variant font-medium">
                        <p><strong className="text-on-surface">Khách hàng:</strong> {reg.fullName}</p>
                        <p><strong className="text-on-surface">Số điện thoại:</strong> {reg.phoneNumber}</p>
                        <p><strong className="text-on-surface">Gói đã chọn:</strong> {reg.selectedPackage}</p>
                        {reg.additionalServices.length > 0 && (
                          <p><strong className="text-on-surface">Dịch vụ thêm:</strong> {reg.additionalServices.join(', ')}</p>
                        )}
                        <p><strong className="text-on-surface">Địa chỉ:</strong> {reg.address}</p>
                      </div>

                      {reg.status === 'pending' && (
                        <button
                          onClick={() => handleCancelTicket(reg.id)}
                          className="text-[10px] text-red-500 font-bold hover:underline"
                        >
                          Hủy yêu cầu
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* SUCCESS TICKET RECEIPT MODAL */}
      {successTicket && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-200">
            {/* Header Banner */}
            <div className="bg-primary text-white p-6 relative">
              <button
                id="close-ticket-btn"
                onClick={() => setSuccessTicket(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white/10 rounded-full text-secondary-container">
                  <ClipboardCheck className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-extrabold text-xl">ĐĂNG KÝ THÀNH CÔNG!</h3>
                  <p className="text-xs text-white/80 font-medium">Đơn hàng của quý khách đang được xử lý</p>
                </div>
              </div>
            </div>

            {/* Receipt Body */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="text-center space-y-1">
                <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider block">Mã đơn hàng dịch vụ</span>
                <span className="font-mono text-2xl font-extrabold text-primary tracking-widest">{successTicket.id}</span>
              </div>

              <div className="border-t border-b border-gray-100 py-4 space-y-3 text-sm font-medium">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Khách hàng:</span>
                  <span className="text-on-surface font-semibold">{successTicket.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Số điện thoại:</span>
                  <span className="text-on-surface font-semibold">{successTicket.phoneNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Gói cước lắp đặt:</span>
                  <span className="text-on-surface font-semibold">{successTicket.selectedPackage}</span>
                </div>
                {successTicket.additionalServices.length > 0 && (
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Dịch vụ kèm theo:</span>
                    <span className="text-on-surface font-semibold">{successTicket.additionalServices.join(', ')}</span>
                  </div>
                )}
                <div className="flex justify-between items-start">
                  <span className="text-on-surface-variant shrink-0 mr-4">Địa chỉ lắp đặt:</span>
                  <span className="text-on-surface font-semibold text-right leading-snug">{successTicket.address}</span>
                </div>
              </div>

              <div className="p-4 bg-secondary-container/10 rounded-2xl border border-secondary-container/20 text-xs md:text-sm font-medium text-on-secondary-container leading-relaxed flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-secondary-container shrink-0 mt-0.5" />
                <div>
                  <strong>Ưu đãi nhận được:</strong> Miễn phí lắp đặt, tặng kèm Modem WiFi 6 + Mesh thế hệ mới và được ưu tiên bảo trì lắp đặt thần tốc 24 giờ.
                </div>
              </div>

              <div className="space-y-3">
                <button
                  id="ticket-confirm-btn"
                  onClick={() => setSuccessTicket(null)}
                  className="w-full py-3.5 bg-primary hover:bg-primary-container text-white font-bold rounded-2xl shadow-lg shadow-primary/15 transition-all text-sm uppercase tracking-wide cursor-pointer"
                >
                  Xác nhận
                </button>
                <p className="text-[10px] text-on-surface-variant text-center font-semibold">
                  Nhân viên VNPT Bình Mỹ sẽ liên hệ qua điện thoại trong vòng 10 - 15 phút.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
