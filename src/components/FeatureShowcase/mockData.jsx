import { LuUtensilsCrossed, LuStore, LuBriefcase } from "react-icons/lu";

export const FEATURES = [
  {
    id: 0,
    subTitle: "Ăn uống",
    icon: <LuUtensilsCrossed size={16} />,
    badge: false,
  },
  {
    id: 1,
    subTitle: "Bán lẻ",
    icon: <LuStore size={16} />,
    badge: true,
  },
  {
    id: 2,
    subTitle: "Dịch vụ",
    icon: <LuBriefcase size={16} />,
    badge: true,
  },
];

export const CONTENT = {
  0: {
    categories: [
      {
        id: "cafe",
        name: "Quán cà phê",
        description:
          "Qtable POS giúp order nhanh, chọn size/topping, in phiếu bar và quản lý mang đi/ngồi lại hiệu quả.",
        image: "/images/feature/cafe.png",
      },
      {
        id: "restaurant",
        name: "Quán ăn / nhà hàng",
        description:
          "Quản lý order theo bàn, chia món, gọi thêm món và thanh toán nhanh chóng cho nhà hàng.",
        image: "/images/feature/restaurant.png",
      },
      {
        id: "bar",
        name: "Quán bar / lounge / pub",
        description:
          "Order nhanh tại quầy, quản lý combo đồ uống và theo dõi doanh thu theo ca.",
        image: "/images/feature/bar.png",
      },
      {
        id: "food-truck",
        name: "Quán ăn di động",
        description:
          "Order và thanh toán linh hoạt trên điện thoại/tablet, phù hợp mô hình kinh doanh di động.",
        image: "/images/feature/food-truck.png",
      },
      {
        id: "milk-tea",
        name: "Tiệm trà sữa",
        description:
          "Tùy chỉnh topping, size, độ ngọt/đá và in tem ly nhanh chóng, chính xác.",
        image: "/images/feature/milk-tea.png",
      },
      {
        id: "bakery",
        name: "Tiệm bánh",
        description:
          "Quản lý đặt bánh theo yêu cầu, đặt trước theo ngày và theo dõi tồn kho nguyên liệu.",
        image: "/images/feature/bakery.png",
      },
    ],
  },
  1: {
    categories: [
      {
        id: "grocery-store",
        name: "Tạp hóa / Siêu thị mini",
        description:
          "Quét mã vạch tính tiền siêu tốc, quản lý hàng nghìn mã hàng và cảnh báo hàng sắp hết hạn sử dụng.",
        image: "/images/feature/grocery.png",
      },
      {
        id: "fashion-boutique",
        name: "Thời trang / Mỹ phẩm",
        description:
          "Quản lý sản phẩm chi tiết theo màu sắc, kích cỡ (size) và dễ dàng tạo các chương trình khuyến mãi, giảm giá.",
        image: "/images/feature/fashion.png",
      },
      {
        id: "mother-baby",
        name: "Cửa hàng Mẹ & Bé",
        description:
          "Tích điểm thành viên tự động, quản lý combo quà tặng và theo dõi lịch sử mua sắm của khách hàng.",
        image: "/images/feature/mother-baby.png",
      },
      {
        id: "pharmacy",
        name: "Nhà thuốc / Dược phẩm",
        description:
          "Quản lý thuốc theo lô, hạn sử dụng, hỗ trợ cắt liều và liên thông dữ liệu dược quốc gia chuẩn xác.",
        image: "/images/feature/pharmacy.png",
      },
      {
        id: "electronics",
        name: "Điện máy / Linh kiện",
        description:
          "Theo dõi hàng hóa qua số Serial/IMEI, quản lý quy trình bảo hành và lịch sử sửa chữa của thiết bị.",
        image: "/images/feature/electronics.png",
      },
    ],
  },
  2: {
    categories: [
      {
        id: "spa-salon",
        name: "Spa / Thẩm mỹ",
        description:
          "Đặt lịch hẹn online, xếp lịch làm việc cho kỹ thuật viên và quản lý liệu trình, thẻ liệu trình của khách.",
        image: "/images/feature/spa-salon.png",
      },
      {
        id: "fitness-gym",
        name: "Phòng Gym / Yoga",
        description:
          "Quản lý gói hội viên theo thời gian, kiểm soát cửa ra vào bằng thẻ/vân tay và tính tiền dịch vụ theo giờ.",
        image: "/images/feature/fitness.png",
      },
      {
        id: "hotel-homestay",
        name: "Khách sạn / Homestay",
        description:
          "Quản lý sơ đồ phòng trực quan, theo dõi trạng thái nhận/trả phòng và tự động tính tiền phụ thu quá giờ.",
        image: "/images/feature/hotel.png",
      },
      {
        id: "car-wash",
        name: "Trung tâm chăm sóc xe",
        description:
          "Quản lý quy trình dịch vụ từ rửa xe đến bảo dưỡng, theo dõi vật tư tiêu hao và doanh thu thợ.",
        image: "/images/feature/car-care.png",
      },
      {
        id: "education-center",
        name: "Trung tâm đào tạo",
        description:
          "Quản lý danh sách học viên, điểm danh lớp học, theo dõi học phí và lịch giảng dạy của giáo viên.",
        image: "/images/feature/education.png",
      },
    ],
  },
};
