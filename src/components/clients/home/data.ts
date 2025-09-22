// ==========================
// Data
// ==========================
import {
  Activity,
  Bookmark,
  BookOpenText,
  Box,
  Brain,
  BriefcaseBusiness,
  Building2,
  Calculator,
  ClipboardCheck,
  Code2,
  Compass,
  DollarSign,
  GraduationCap,
  HandCoins,
  LayoutGrid,
  Lightbulb,
  LineChart,
  Megaphone,
  PenSquare,
  Percent,
  PiggyBank,
  Search,
  Shield,
  Smartphone,
  Sparkles,
  Star,
  ThumbsUp,
  Wallet,
  Wand2,
} from "lucide-react";

import { MenuColumns } from "@/components/clients/home/types";

const MENU_DATA: Record<string, MenuColumns> = {
  jobs: {
    left: [
      {
        title: "VIỆC LÀM",
        items: [
          { label: "Tìm việc làm", icon: Search },
          { label: "Việc làm đã lưu", icon: Bookmark },
          { label: "Việc làm đã ứng tuyển", icon: ClipboardCheck },
          { label: "Việc làm phù hợp", icon: ThumbsUp },
        ],
      },
      {
        title: "CÔNG TY",
        items: [
          { label: "Danh sách công ty", icon: Building2 },
          { label: "Top công ty", icon: Sparkles },
        ],
      },
    ],
    right: [
      [
        "Việc làm Nhân viên kinh doanh",
        "Việc làm Kế toán",
        "Việc làm Marketing",
        "Việc làm Hành chính nhân sự",
        "Việc làm Chăm sóc khách hàng",
        "Việc làm Ngân hàng",
        "Việc làm IT",
      ],
      [
        "Việc làm Lao động phổ thông",
        "Việc làm Senior",
        "Việc làm Kỹ sư xây dựng",
        "Việc làm Thiết kế đồ hoạ",
        "Việc làm Bất động sản",
        "Việc làm Giáo dục",
        "Việc làm telesales",
      ],
    ],
  },
  cv: {
    left: [
      {
        title: "Mẫu CV theo style →",
        items: [
          { label: "Mẫu CV Đơn giản", icon: Box },
          { label: "Mẫu CV Ấn tượng", icon: Wand2 },
          { label: "Mẫu CV Chuyên nghiệp", icon: Star },
          { label: "Mẫu CV Hiện đại", icon: PenSquare },
        ],
      },
      {
        title: "Mẫu CV theo vị trí ứng tuyển →",
        items: [
          { label: "Nhân viên kinh doanh", icon: BriefcaseBusiness },
          { label: "Lập trình viên", icon: Code2 },
          { label: "Nhân viên kế toán", icon: Calculator },
          { label: "Chuyên viên marketing", icon: Megaphone },
        ],
      },
    ],
    right: [
      ["Quản lý CV", "Tải CV lên", "Hướng dẫn viết CV"],
      ["Quản lý Cover Letter", "Mẫu Cover Letter"],
    ],
  },
  tools: {
    full: [
      {
        title: "KHÁM PHÁ VÀ NÂNG CẤP BẢN THÂN",
        items: [
          { label: "Trắc nghiệm MBTI", icon: Brain },
          { label: "Trắc nghiệm MI", icon: Activity },
          { label: "Kabaxp Skills", icon: LayoutGrid },
          { label: "Khóa học", icon: GraduationCap },
        ],
      },
      {
        title: "CÔNG CỤ",
        items: [
          { label: "Tính lương Gross - Net", icon: DollarSign },
          { label: "Tính thuế thu nhập cá nhân", icon: Percent },
          { label: "Tính lãi suất kép", icon: PiggyBank },
          { label: "Tính bảo hiểm thất nghiệp", icon: HandCoins },
          { label: "Tính bảo hiểm xã hội một lần", icon: HandCoins },
          { label: "Lập kế hoạch tiết kiệm", icon: PiggyBank },
          { label: "Mobile App Kabaxp", icon: Smartphone },
        ],
      },
    ],
  },
  guide: {
    left: [
      {
        items: [
          { label: "Định hướng nghề nghiệp", icon: Compass },
          { label: "Bí kíp tìm việc", icon: Lightbulb },
          { label: "Chế độ lương thưởng", icon: Wallet },
          { label: "Kiến thức chuyên ngành", icon: BookOpenText },
          { label: "Hành trang nghề nghiệp", icon: Shield },
          { label: "Thị trường & xu hướng tuyển dụng", icon: LineChart },
        ],
      },
    ],
    featureCards: {
      heading: "Bài viết nổi bật",
      items: [
        {
          title:
            "Tổng hợp 60 câu hỏi phỏng vấn kế toán theo nghiệp vụ (có đáp án)",
          excerpt:
            "Các ứng viên kế toán cần chuẩn bị những kiến thức và chuyên môn nghiệp vụ gì để tham gia...",
          image:
            "https://images.unsplash.com/photo-1560264418-c4445382edbc?w=600&q=80",
        },
        {
          title:
            "Nhân viên bán hàng là gì? Bảng mô tả công việc nhân viên bán hàng",
          excerpt:
            "Nhân viên bán hàng là một nghề 'dễ mà khó' đang được rất nhiều người quan tâm theo đuổi...",
          image:
            "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600&q=80",
        },
      ],
    },
  },
};

export { MENU_DATA };
