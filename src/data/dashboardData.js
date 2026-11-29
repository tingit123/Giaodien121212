export const NAV_TABS = [
  { id: 'overview', label: 'Tổng quan' },
  { id: 'diagnosis', label: 'Chẩn đoán & Lộ trình' },
  { id: 'cv-ai', label: 'Phân tích CV (AI)' },
  { id: 'jobs', label: 'Việc làm' },
  { id: 'explore', label: 'Khám phá ngành nghề' },
  { id: 'ai-courses', label: 'Khóa học AI' },
  { id: 'notifications', label: 'Thông báo' },
  { id: 'soft-skills', label: 'Cẩm nang kỹ năng mềm' },
];

export const DEMO_ROLES = [
  { id: 'guest', label: 'Demo Role', badge: 'Khách' },
  { id: 'candidate', label: 'Ứng viên', badge: 'Candidate' },
  { id: 'employer', label: 'Nhà tuyển dụng', badge: 'HR' },
  { id: 'admin', label: 'Quản trị viên', badge: 'Admin' },
];

export const PROVINCES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'hn', label: 'Hà Nội' },
  { id: 'hcm', label: 'TP. Hồ Chí Minh' },
  { id: 'dn', label: 'Đà Nẵng' },
  { id: 'an-giang', label: 'An Giang' },
  { id: 'bac-ninh', label: 'Bắc Ninh' },
  { id: 'ca-mau', label: 'Cà Mau' },
  { id: 'cao-bang', label: 'Cao Bằng' },
  { id: 'can-tho', label: 'Cần Thơ' },
  { id: 'dak-lak', label: 'Đắk Lắk' },
  { id: 'dien-bien', label: 'Điện Biên' },
  { id: 'dong-nai', label: 'Đồng Nai' },
  { id: 'dong-thap', label: 'Đồng Tháp' },
  { id: 'gia-lai', label: 'Gia Lai' },
  { id: 'ha-tinh', label: 'Hà Tĩnh' },
  { id: 'hai-phong', label: 'Hải Phòng' },
  { id: 'hue', label: 'Huế' },
  { id: 'hung-yen', label: 'Hưng Yên' },
  { id: 'khanh-hoa', label: 'Khánh Hòa' },
  { id: 'lai-chau', label: 'Lai Châu' },
  { id: 'lang-son', label: 'Lạng Sơn' },
  { id: 'lao-cai', label: 'Lào Cai' },
  { id: 'lam-dong', label: 'Lâm Đồng' },
  { id: 'nghe-an', label: 'Nghệ An' },
  { id: 'ninh-binh', label: 'Ninh Bình' },
  { id: 'phu-tho', label: 'Phú Thọ' },
  { id: 'quang-ngai', label: 'Quảng Ngãi' },
  { id: 'quang-ninh', label: 'Quảng Ninh' },
  { id: 'quang-tri', label: 'Quảng Trị' },
  { id: 'son-la', label: 'Sơn La' },
  { id: 'tay-ninh', label: 'Tây Ninh' },
  { id: 'thai-nguyen', label: 'Thái Nguyên' },
  { id: 'thanh-hoa', label: 'Thanh Hóa' },
  { id: 'tuyen-quang', label: 'Tuyên Quang' },
  { id: 'vinh-long', label: 'Vĩnh Long' },
];

export const QUARTERS = [
  {
    id: 'q3_2026',
    label: 'Quý 3/2026',
    hasData: true,
    updatedAt: '20/11/2026',
    statusText: 'Q3/2026 • Cập nhật: 20/11/2026',
    subtitle: 'Tổng hợp từ 1,200+ tin tuyển dụng doanh nghiệp tại Cần Thơ & ĐBSCL.',
  },
  {
    id: 'q2_2026',
    label: 'Quý 2/2026',
    hasData: true,
    updatedAt: '15/04/2026',
    statusText: 'Q2/2026 • Cập nhật: 15/04/2026',
    subtitle: 'Dữ liệu tổng hợp từ 1,000+ tin tuyển dụng trực tuyến trên toàn quốc.',
  },
  {
    id: 'q1_2026',
    label: 'Quý 1/2026',
    hasData: true,
    updatedAt: '01/01/2026',
    statusText: 'Q1/2026 • Cập nhật: 01/01/2026',
    subtitle: 'Dữ liệu tổng hợp từ kỳ khảo sát đầu năm 2026.',
  },
];

export const SAMPLE_SKILL_GAPS = [
  { skill: 'Python', demand: 89, supply: 34, gap: 55 },
  { skill: 'Machine Learning', demand: 84, supply: 36, gap: 48 },
  { skill: 'Docker & Cloud DevOps', demand: 82, supply: 38, gap: 44 },
  { skill: 'Cybersecurity & Mạng', demand: 78, supply: 38, gap: 40 },
  { skill: 'Kubernetes & Microservices', demand: 74, supply: 38, gap: 36 },
];

export const SAMPLE_INDUSTRY_DIST = [
  { name: 'IT & Công nghệ', count: 355, share: 36, color: '#0D9488' },
  { name: 'Du lịch', count: 250, share: 25, color: '#10B981' },
  { name: 'Logistics', count: 180, share: 18, color: '#F59E0B' },
  { name: 'Kinh tế', count: 201, share: 21, color: '#EF4444' },
];

export const TREND_CARDS = [
  {
    id: 'it',
    tag: 'DẪN ĐẦU CHUYỂN DỊCH',
    tagIcon: 'rocket',
    tagColor: 'text-emerald-600',
    title: 'IT & Công nghệ',
    metric: '+35.1%',
    metricLabel: 'tăng trưởng việc làm',
    metricColor: 'text-emerald-600',
    description: 'Tỷ trọng tăng từ 29.8% → 38.5% (+8.7 điểm % thị phần)',
  },
  {
    id: 'logistics',
    tag: 'ĐÓN SÓNG HẠ TẦNG',
    tagIcon: 'building',
    tagColor: 'text-amber-600',
    title: 'Logistics & XNK',
    metric: '+26.8%',
    metricLabel: 'tăng trưởng',
    metricColor: 'text-amber-500',
    description: 'Tỷ trọng tăng từ 19.9% → 24.1% (+4.2 điểm % thị phần)',
  },
  {
    id: 'tourism',
    tag: 'DU LỊCH & KHÁCH SẠN',
    tagIcon: 'compass',
    tagColor: 'text-teal-600',
    title: 'Du lịch & Khách sạn',
    metric: '+3.8%',
    metricLabel: 'tăng trưởng ổn định',
    metricColor: 'text-teal-600',
    description: 'Tỷ trọng duy trì ổn định 22.0% → 21.8% (218 tin)',
  },
  {
    id: 'finance',
    tag: 'THU HẸP DO TỰ ĐỘNG HÓA',
    tagIcon: 'trendingDown',
    tagColor: 'text-rose-600',
    title: 'Kế toán – Tài chính',
    metric: '-42.2%',
    metricLabel: 'sụt giảm tỷ trọng',
    metricColor: 'text-rose-600',
    description: 'Thị phần sụt giảm từ 28.3% → 15.6% (-12.7 điểm %)',
  },
];

export const LINE_CHART_YEARS = ['2023', '2024', '2025', '2026', '2027 (Dự báo)'];

export const LINE_CHART_SERIES = [
  {
    id: 'it',
    name: 'IT & Công nghệ',
    color: '#2563eb',
    values: [180, 232, 286, 385, 458],
  },
  {
    id: 'logistics',
    name: 'Logistics & XNK',
    color: '#f59e0b',
    values: [142, 166, 194, 241, 290],
  },
  {
    id: 'tourism',
    name: 'Du lịch & Khách sạn',
    color: '#14b8a6',
    values: [154, 185, 214, 218, 226],
  },
  {
    id: 'finance',
    name: 'Kế toán – Tài chính',
    color: '#8b5cf6',
    values: [308, 295, 275, 156, 112],
  },
];

export const BAR_COMPARISON_DATA = [
  {
    sector: 'IT & Công nghệ',
    shortLabel: ['IT', '& Công nghệ'],
    y2025: 29.8,
    y2026: 38.5,
    color2026: '#3b82f6',
  },
  {
    sector: 'Logistics & XNK',
    shortLabel: ['Logistics', '& XNK'],
    y2025: 19.9,
    y2026: 24.1,
    color2026: '#f59e0b',
  },
  {
    sector: 'Du lịch & Khách sạn',
    shortLabel: ['Du lịch', '& Khách sạn'],
    y2025: 22.0,
    y2026: 21.8,
    color2026: '#14b8a6',
  },
  {
    sector: 'Kế toán – Tài chính',
    shortLabel: ['Kế toán', '– Tài chính'],
    y2025: 28.3,
    y2026: 15.6,
    color2026: '#8b5cf6',
  },
];

export const SHIFT_TABLE_DATA = [
  {
    sector: 'IT & Công nghệ',
    share2025: '29.8%',
    share2026: '38.5%',
    delta: '+35.1%',
    deltaType: 'positive',
    reason: 'Nhu cầu chuyển đổi số, tích hợp AI tạo sinh, Cloud và an ninh mạng tăng mạnh.',
  },
  {
    sector: 'Logistics & XNK',
    share2025: '19.9%',
    share2026: '24.1%',
    delta: '+26.8%',
    deltaType: 'warning',
    reason: 'Mở rộng hạ tầng cảng biển, thương mại điện tử xuyên biên giới và chuỗi cung ứng.',
  },
  {
    sector: 'Du lịch & Khách sạn',
    share2025: '22.0%',
    share2026: '21.8%',
    delta: '+3.8%',
    deltaType: 'teal',
    reason: 'Thị trường phục hồi ổn định, nhu cầu nhân sự vận hành và dịch vụ giữ nhịp đều.',
  },
  {
    sector: 'Kế toán – Tài chính',
    share2025: '28.3%',
    share2026: '15.6%',
    delta: '-42.2%',
    deltaType: 'negative',
    reason: 'Tác động từ tự động hóa quy trình (RPA), phần mềm kế toán thông minh và AI.',
  },
];
