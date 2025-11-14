// 2) src/types/company.ts — backend & UI shapes
// =============================================
export type CompanyBackend = {
  id: number;
  name: string;
  logoCompany: string;
  bannerCompany: string;
  emailCompany?: string | null;
  typeCompany?: string | null;
  industryCompany?: string | null;
  sizeCompany?: number | null; // prisma Int (may be null)
  location?: string[] | null;
  foundedYear?: number | null;
  overviewCompany?: string | null;
  imageCompany?: string[] | null;
  descriptionCompany?: string | null;
  summaryCompany?: string | null;
  link?: string | null;
  addedDate?: string | null;
  updatedDate?: string | null;
  deletedDate?: string | null;
};

export type CompanyUI = {
  id: string;
  name: string;
  logoCompany: string | null;
  bannerCompany: string | null;
  yearFounded?: number;
  summaryCompany?: string;
  scaleCompany?: string; // UI expects a range label
  industryCompany?: string;
  location?: string[];
  email?: string;
  phone?: string;
  linkWebsite?: string;
  imageUrl?: string[] | undefined;
};

// ---- Reviews Types ----
export type CompanyReviewBackend = {
  id: number;
  companyId: number;
  reviewerId?: number;
  reviewer?: { id: number; displayName: string };
  rating: number;
  title: string;
  content: string;
  createdAt?: string;
  updatedAt?: string;
  deletedDate?: string | null;
  status?: string; // "APPROVED" | "PENDING" | ...
};

export type CompanyReviewUI = {
  id: number;
  rating: number;
  title: string;
  content: string;
  createdAt?: string; // ISO string; UI sẽ tự định dạng ngày
  reviewer: {
    displayName: string; // tạm thời: "Người dùng #<reviewerId>"
    role?: string; // nếu backend bổ sung role sau này thì map vào đây
  };
};

export type CompanyReviewsData = {
  averageRating: number; // ví dụ 4.2
  totalReviews: number; // tổng số review
  ratingDistribution: { [key: number]: number }; // {5: n, 4: n, 3: n, 2: n, 1: n}
  reviews: CompanyReviewUI[]; // danh sách review để vẽ thẻ
};

// company.ts
export type UserBackend = {
  id: number;
  displayName: string;
  imagePersonal?: string | null; // BE có thể đặt là avatarUrl/ imagePersonal...
  summaryPersonal?: string | null;
};

export type EmployeeCompanyBackend = {
  userId: number;
  companyId: number;
  roleInCompany?: string | null;
  user?: UserBackend | null;
};

// Dữ liệu cho card lãnh đạo
export type TeamMemberUI = {
  userId: number;
  displayName: string;
  roleInCompany: string;
  imagePersonal?: string;
  summaryPersonal?: string;
};

// company.ts
export type PartnerBackend = {
  id: number;
  name: string;
  logoUrl?: string | null;
  website?: string | null;
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
  deletedDate?: string | null;
};

export type CompanyPartnerBackend = {
  companyId: number;
  partnerId: number;
  partnership?: string | null; // "TECHNOLOGY"...
  startedOn?: string | null;
  endedOn?: string | null;
  isActive?: boolean;
  isFeatured?: boolean;
  sortOrder?: number | null;
  notes?: string | null;
  createdAt?: string;
  updatedAt?: string;
  partner: PartnerBackend; // ← BE trả kèm nested partner
};

// UI cho PartnersSection
export type PartnerItemUI = {
  id: number;
  name: string;
  logoUrl?: string;
  website?: string;
};

// --- ADD: Job Post types ---
// Mô tả Job (nằm trong jobDescription.job)
export type JobBackend = {
  id: number;
  nameJob?: string | null; // tiêu đề
  typeJob?: string | null; // "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN"
  location?: string | null;
  skills?: string[] | unknown | null; // array/JSON/string → sẽ coerce thành string[]
  domain?: string | null;
  major?: string | null;
  experienceYearsMin?: number | null;
  experienceYearsMax?: number | null;
  salaryFrom?: number | null;
  salaryTo?: number | null;
  currency?: string | null; // "VND" | "USD"...
  summaryJob?: string | null;
  schedule?: {
    workDays?: string[] | null; // ["Mon","Tue",...]
    weeklyHours?: number | null;
  } | null;
  shiftHours?: string | null;
  shiftDates?: string[] | null;
  numberOfHires?: number | null;
  startedDate?: string | null;
  expiredDate?: string | null;
};

// BỔ SUNG thuộc tính job vào JobDescriptionBackend (phần còn lại giữ nguyên)
export type JobDescriptionBackend = {
  id: number;
  title?: string | null;
  location?: string | null;
  employmentType?: string | null;
  level?: string | null;
  salaryMin?: number | null;
  salaryMax?: number | null;
  currency?: string | null;
  skills?: string[] | null;
  describeJob?: string | null;
  requirementMandatory?: string | null;
  primitiveSkills?: string | null;

  // NEW: dữ liệu job thật sự
  job?: JobBackend | null;
};

export type JobPostBackend = {
  id: number;
  companyId: number;
  postedDate?: string | null;
  validUntil?: string | null;
  status?: string | null; // "OPEN" | "CLOSED"
  jobDescription?: JobDescriptionBackend | null;
  recruiter?: UserBackend | null;
  hiringManager?: UserBackend | null;
};

export type JobPostUI = {
  id: number;
  title: string;
  location?: string;
  employmentType?: string;
  level?: string;
  postedDate?: string;
  salaryLabel?: string;
  recruiterName?: string;
  hiringManagerName?: string;
  tags: string[];
  excerpt?: string; // tóm tắt từ describeJob/requirement
};
