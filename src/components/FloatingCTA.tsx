import { useState, useEffect } from 'react';
import { Phone, MessageCircle, MessageSquare, Send, X, ShieldAlert, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export default function FloatingCTA() {
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Initialize welcome messages when chat is opened
  useEffect(() => {
    if (showChat && chatMessages.length === 0) {
      setChatMessages([
        {
          id: 'welcome-1',
          sender: 'bot',
          text: 'Xin chào quý khách! Cảm ơn bạn đã quan tâm đến dịch vụ Cáp Quang VNPT tại khu vực Bình Mỹ.',
          time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        },
        {
          id: 'welcome-2',
          sender: 'bot',
          text: 'Tôi có thể hỗ trợ giải đáp nhanh các gói cước Internet, khuyến mãi mới nhất hoặc đặt lịch lắp đặt cho bạn. Bạn quan tâm đến dịch vụ nào ạ?',
          time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }
  }, [showChat]);

  const handleScrollToForm = () => {
    const formElement = document.getElementById('form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulated responses based on keyword queries
    setTimeout(() => {
      let replyText = 'Dạ, yêu cầu của quý khách đang được chuyển đến nhân viên tư vấn khu vực Bình Mỹ. Bạn vui lòng để lại Số điện thoại trong khung đăng ký bên dưới hoặc liên hệ Hotline 0913 099 000 để được lắp đặt siêu tốc nhé!';
      const lowercaseText = textToSend.toLowerCase();

      if (lowercaseText.includes('giá') || lowercaseText.includes('gói') || lowercaseText.includes('bao nhiêu')) {
        replyText = 'VNPT Bình Mỹ đang ưu đãi gói HOME 1 (300Mbps) chỉ từ 190.000đ/tháng và HOME 2 MESH (500Mbps kèm Mesh) chỉ 240.000đ/tháng (bán chạy nhất). Quý khách có muốn đăng ký tư vấn trực tiếp gói này không ạ?';
      } else if (lowercaseText.includes('mesh') || lowercaseText.includes('wifi')) {
        replyText = 'Dịch vụ Mesh WiFi 6 của VNPT giúp phủ sóng xuyên tường cực mạnh, loại bỏ điểm chết và tự động chuyển vùng khi di chuyển trong nhà. Đơn giá chỉ chênh lệch khoảng 20k-30k so với gói thường thôi ạ!';
      } else if (lowercaseText.includes('lắp') || lowercaseText.includes('thời gian') || lowercaseText.includes('bao lâu')) {
        replyText = 'Dạ thời gian lắp đặt tại Bình Mỹ cam kết hoàn tất cực nhanh trong vòng 24 giờ kể từ khi đăng ký ạ. Đội ngũ kỹ thuật hỗ trợ miễn phí thiết bị modem wifi 6 hoàn toàn.';
      } else if (lowercaseText.includes('khuyến mãi') || lowercaseText.includes('ưu đãi')) {
        replyText = 'Tháng này khi quý khách tham gia đóng trước 6 tháng cước sẽ được tặng thêm 1 tháng sử dụng, đóng trước 12 tháng được tặng thêm tới 3 tháng cước và miễn phí 100% phí lắp đặt vật tư!';
      }

      const botMsg: ChatMessage = {
        id: `msg-bot-${Date.now()}`,
        sender: 'bot',
        text: replyText,
        time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      };

      setChatMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const quickReplies = [
    'Gói cước rẻ nhất?',
    'Khuyến mãi tháng này?',
    'Thời gian lắp đặt?',
    'Đăng ký như thế nào?',
  ];

  return (
    <>
      {/* Floating CTA bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-2xl px-2">
        <div className="bg-white/90 backdrop-blur-2xl border border-gray-200/50 shadow-2xl rounded-full px-6 py-3 flex justify-between items-center gap-4 transition-all duration-300">
          
          {/* Hotline info for Desktop */}
          <div className="hidden sm:flex flex-col">
            <span className="text-[10px] uppercase font-bold tracking-wider text-on-surface-variant">Hotline Bình Mỹ</span>
            <span className="text-primary font-extrabold text-base md:text-lg">0913 099 000</span>
          </div>

          {/* Quick interactive buttons */}
          <div className="flex flex-1 justify-around sm:justify-end gap-3 sm:gap-4 items-center">
            {/* Call icon on mobile */}
            <a 
              id="cta-mob-call"
              href="tel:0913099000" 
              className="flex flex-col items-center sm:hidden text-primary group"
            >
              <div className="p-2 bg-primary/10 rounded-full group-hover:bg-primary group-hover:text-white transition-all">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold mt-1">Gọi ngay</span>
            </a>

            {/* Zalo Button (Launches chat) */}
            <button 
              id="cta-zalo"
              onClick={() => setShowChat(true)}
              className="flex flex-col items-center text-blue-600 group cursor-pointer"
            >
              <div className="p-2 bg-blue-50 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-all">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold mt-1">Zalo Chat</span>
            </button>

            {/* Inbox Button (Launches chat) */}
            <button 
              id="cta-inbox"
              onClick={() => setShowChat(true)}
              className="flex flex-col items-center text-indigo-600 group cursor-pointer"
            >
              <div className="p-2 bg-indigo-50 rounded-full group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold mt-1">Inbox hỗ trợ</span>
            </button>

            {/* Quick action button */}
            <button 
              id="cta-register"
              onClick={handleScrollToForm}
              className="bg-primary text-white px-6 py-3 rounded-full font-bold text-xs md:text-sm shadow-lg shadow-primary/20 hover:bg-primary-container hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              Đăng ký nhanh
            </button>
          </div>
        </div>
      </div>

      {/* Floating Chat Box Panel */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            id="chat-assistant-widget"
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-28 right-6 z-50 w-[360px] md:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Chat Header */}
            <div className="bg-primary text-white p-4 flex justify-between items-center relative shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg text-secondary-container">
                  V
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight">Hỗ Trợ VNPT Bình Mỹ</h4>
                  <p className="text-[10px] text-white/80 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span> Sẵn sàng giải đáp 24/7
                  </p>
                </div>
              </div>
              <button
                id="close-chat-btn"
                onClick={() => setShowChat(false)}
                className="p-1.5 rounded-full hover:bg-white/10 text-white/90 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body (Message logs) */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50 flex flex-col">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[80%] ${
                    msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  <div
                    className={`p-3.5 rounded-2xl text-sm font-medium leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-primary text-white rounded-tr-none'
                        : 'bg-white text-on-surface rounded-tl-none border border-gray-100'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-on-surface-variant font-medium mt-1 px-1">
                    {msg.time}
                  </span>
                </div>
              ))}

              {isTyping && (
                <div className="self-start flex flex-col items-start max-w-[80%]">
                  <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-100 flex items-center gap-1 shadow-sm">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick replies */}
            <div className="p-3 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleSendMessage(reply)}
                  className="px-3.5 py-1.5 bg-gray-50 border border-gray-200 text-xs font-bold rounded-full text-on-surface-variant hover:border-primary hover:text-primary transition-all cursor-pointer"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Chat Input form */}
            <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder="Nhập câu hỏi của bạn tại đây..."
                className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 text-xs md:text-sm font-medium focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary outline-none"
              />
              <button
                id="send-chat-btn"
                onClick={() => handleSendMessage(inputValue)}
                className="p-3 bg-primary hover:bg-primary-container text-white rounded-2xl transition-all shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
