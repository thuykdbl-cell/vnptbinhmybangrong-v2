import { Package, FAQItem } from './types';

export const PACKAGES: Package[] = [
  // Gói Cơ Bản
  {
    id: 'home1',
    name: 'HOME 1',
    speed: '300 Mbps',
    price: '190.000đ',
    priceNum: 190000,
    features: [
      'Modem WiFi chuẩn AC hai băng tần',
      'Phù hợp cho 3 - 5 thiết bị truy cập đồng thời',
      'Tặng tính năng bảo mật GreenNet chặn web độc hại',
      'Tặng thêm 1-3 tháng cước khi thanh toán trước'
    ],
    isMesh: false
  },
  {
    id: 'home2',
    name: 'HOME 2',
    speed: '500 Mbps',
    price: '235.000đ',
    priceNum: 235000,
    features: [
      'Modem WiFi 6 thế hệ mới siêu tốc',
      'Phù hợp hộ gia đình nhiều phòng, nhà thông minh',
      'Ưu tiên băng thông truyền phát video 4K/8K',
      'Tặng thêm 1-3 tháng cước khi thanh toán trước'
    ],
    isMesh: false,
    badge: 'Phổ biến'
  },
  {
    id: 'home3',
    name: 'HOME 3',
    speed: '1 Gbps',
    price: '290.000đ',
    priceNum: 290000,
    features: [
      'WiFi 6 tốc độ cực đại không giới hạn',
      'Miễn phí 100% phí lắp đặt vật tư ban đầu',
      'Tối ưu độ trễ cho Gaming & WorkfromHome',
      'Tặng thêm 1-3 tháng cước khi thanh toán trước'
    ],
    isMesh: false
  },
  // Gói Kèm Mesh
  {
    id: 'home1_mesh1',
    name: 'HOME 1 MESH',
    speed: '300 Mbps',
    price: '215.000đ',
    priceNum: 215000,
    features: [
      'Modem WiFi chuẩn AC tốc độ cao',
      'Trang bị thêm +1 Thiết bị Mesh WiFi 6',
      'Phủ sóng rộng, loại bỏ hoàn toàn góc chết',
      'Tặng tính năng bảo mật GreenNet'
    ],
    isMesh: true,
    meshCount: 1
  },
  {
    id: 'home1_mesh2',
    name: 'HOME 1 MESH (X2)',
    speed: '300 Mbps',
    price: '220.000đ',
    priceNum: 220000,
    features: [
      'Modem WiFi chuẩn AC tốc độ cao',
      'Trang bị thêm +2 Thiết bị Mesh WiFi 6',
      'Bảo phủ toàn bộ ngôi nhà nhiều tầng, nhà ống',
      'Tặng tính năng bảo mật GreenNet'
    ],
    isMesh: true,
    meshCount: 2
  },
  {
    id: 'home2_mesh1',
    name: 'HOME 2 MESH',
    speed: '500 Mbps',
    price: '240.000đ',
    priceNum: 240000,
    features: [
      'Modem WiFi 6 thế hệ mới cực đỉnh',
      'Trang bị thêm +1 Thiết bị Mesh WiFi 6',
      'Tự động chuyển vùng thông minh seamless roaming',
      'Phù hợp nhà phố diện tích rộng hoặc biệt thự'
    ],
    isMesh: true,
    meshCount: 1,
    badge: 'Bán chạy nhất'
  },
  {
    id: 'home2_mesh2',
    name: 'HOME 2 MESH (X2)',
    speed: '500 Mbps',
    price: '245.000đ',
    priceNum: 245000,
    features: [
      'Modem WiFi 6 thế hệ mới cực đỉnh',
      'Trang bị thêm +2 Thiết bị Mesh WiFi 6',
      'Giải pháp tối ưu cho biệt thự nhiều tầng, sân vườn',
      'Phù hợp cho hơn 30 thiết bị kết nối cùng lúc'
    ],
    isMesh: true,
    meshCount: 2
  },
  {
    id: 'home3_mesh1',
    name: 'HOME 3 MESH',
    speed: '1 Gbps',
    price: '310.000đ',
    priceNum: 310000,
    features: [
      'WiFi 6 tốc độ cực đại 1000Mbps',
      'Trang bị thêm +1 Thiết bị Mesh WiFi 6',
      'Băng thông siêu khủng cho doanh nghiệp nhỏ & streamer',
      'Hỗ trợ kỹ thuật 24/7 ưu tiên đặc biệt'
    ],
    isMesh: true,
    meshCount: 1
  },
  {
    id: 'home3_mesh2',
    name: 'HOME 3 MESH (X2)',
    speed: '1 Gbps',
    price: '335.000đ',
    priceNum: 335000,
    features: [
      'WiFi 6 tốc độ cực đại 1000Mbps',
      'Trang bị thêm +2 Thiết bị Mesh WiFi 6',
      'Giải pháp sóng bao phủ toàn vẹn tòa nhà, showroom',
      'Hỗ trợ kỹ thuật 24/7 ưu tiên đặc biệt'
    ],
    isMesh: true,
    meshCount: 2
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Lắp đặt Internet VNPT tại Bình Mỹ mất bao lâu?',
    answer: 'Chúng tôi cam kết khảo sát và hoàn tất lắp đặt trong vòng 24 giờ kể từ khi tiếp nhận thông tin đăng ký trực tuyến hoặc qua hotline. Tại khu vực Bình Mỹ, đội ngũ kỹ thuật luôn túc trực để bàn giao đường truyền cho quý khách nhanh nhất, thường là ngay trong ngày.'
  },
  {
    question: 'Dịch vụ Mesh WiFi có gì khác so với modem WiFi thông thường?',
    answer: 'WiFi Mesh sử dụng nhiều node thiết bị phát sóng liên kết trực tiếp với nhau tạo thành một mạng lưới đồng nhất. Thiết bị thông minh của bạn sẽ tự động chuyển đổi sang kết nối với node gần nhất có sóng mạnh nhất khi di chuyển trong nhà mà không lo rớt mạng, gián đoạn hay phải đổi mạng thủ công như bộ kích sóng thông thường.'
  },
  {
    question: 'Làm sao để thanh toán cước phí hàng tháng tại Bình Mỹ?',
    answer: 'VNPT hỗ trợ rất nhiều hình thức thanh toán cực kỳ tiện lợi: Thanh toán trực tuyến qua ứng dụng My VNPT, Ví VNPT Money, Mobile Banking của tất cả các ngân hàng, thiết lập thanh toán tự động hàng tháng hoặc nộp tiền trực tiếp tại các điểm giao dịch VNPT, điểm ủy quyền Vinaphone và hệ thống cửa hàng tiện lợi toàn quốc.'
  },
  {
    question: 'Tôi được nhận khuyến mãi gì khi đóng trước cước phí 6 tháng hoặc 12 tháng?',
    answer: 'Khi lựa chọn trả trước cước phí, quý khách sẽ được miễn phí 100% chi phí lắp đặt vật tư ( trị giá lên tới 300.000đ). Đồng thời được tặng thêm 01 tháng cước sử dụng miễn phí khi trả trước 6 tháng, hoặc tặng thêm tới 03 tháng cước khi trả trước 12 tháng.'
  },
  {
    question: 'GreenNet tích hợp sẵn trong gói cước có tác dụng gì?',
    answer: 'GreenNet là giải pháp bảo mật lọc nội dung trực tuyến từ VNPT. Dịch vụ tự động ngăn chặn các trang web độc hại, lừa đảo, cờ bạc, nội dung không lành mạnh và các mối nguy hại tiềm ẩn trên Internet, giúp con em bạn học tập giải trí lành mạnh và an toàn tuyệt đối.'
  }
];
