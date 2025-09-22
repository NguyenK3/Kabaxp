// ---- Mock data ----
const jobs = [
  {
    id: "1",
    company: "Công Nghệ Thông Tin (HO25.336)",
    companyShort: "MB",
    title: "[Middle, Senior] Mobile Developer (Flutter, React Native) - Khối",
    location: "Hà Nội",
    exp: "2 năm",
    posted: "1 tuần trước",
    salary: "Thoả thuận",
    applicants: 32,
    companySize: "1000+",
    tags: ["Mobile Developer", "IT - Phần mềm", "Ngân hàng"],
    top: true,
    pro: true,
  },
  {
    id: "2",
    company: "CÔNG TY CỔ PHẦN TCC & PARTNERS",
    companyShort: "TCC",
    title: "Lập Trình Viên Ứng Dụng Mobile - React Native Developer",
    location: "Hà Nội",
    exp: "1 năm",
    posted: "1 tuần trước",
    salary: "10 - 15 triệu",
    applicants: 18,
    companySize: "51-200",
    tags: ["React Native", "Mobile", "Đề xuất cho bạn"],
    top: false,
    pro: false,
  },
  {
    id: "3",
    company: "Công Nghệ Thông Tin (HO25.335)",
    companyShort: "MB",
    title: "[Junior, Middle] Mobile Developer (Flutter, React Native) - Khối",
    location: "Hà Nội",
    exp: "1 năm",
    posted: "3 ngày trước",
    salary: "Thoả thuận",
    applicants: 26,
    companySize: "1000+",
    tags: ["Mobile", "React Native"],
    top: true,
    pro: true,
  },
  {
    id: "4",
    company: "CÔNG TY TNHH DSS SOLUTION VIỆT NAM",
    companyShort: "DSS",
    title:
      "Technical Project Manager (PM) - Python/React/NextJS/OpenAI (Làm T2-T6, 1 Tháng Được Remote 5 Ngày)",
    location: "Hà Nội",
    exp: "3+ năm",
    posted: "1 ngày trước",
    salary: "Tới 40 triệu",
    applicants: 6,
    companySize: "201-500",
    tags: ["Project Manager", "React", "NextJS"],
    top: false,
    pro: false,
  },
];

const categories = [
  { value: "se", label: "Software Engineering" },
  { value: "itms", label: "IT Management/Specialist" },
];

const trendingTags = [
  "React",
  "Next.js",
  "React Native",
  "Flutter",
  "Node.js",
  "TypeScript",
  "Python",
  "AI",
  "FinTech",
  "Microservices",
  "Kubernetes",
  "Remote",
];

const expOptions = [
  { value: "all", label: "Kinh nghiệm: Tất cả" },
  { value: "lt1", label: "Dưới 1 năm" },
  { value: "1y", label: "1 năm" },
  { value: "2y", label: "2 năm" },
  { value: "3y", label: "3 năm" },
  { value: "4y", label: "4 năm" },
  { value: "5y", label: "5 năm" },
  { value: "gt5", label: "Trên 5 năm" },
];

export { jobs, categories, trendingTags, expOptions };
