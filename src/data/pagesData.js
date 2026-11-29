export const TARGET_ROLES = [
  {
    id: 'software-engineer',
    name: 'Software Engineer (Kỹ sư phần mềm)',
    requiredSkills: [
      { name: 'Java', level: 'Bắt buộc' },
      { name: 'C++', level: 'Bắt buộc' },
      { name: 'Python', level: 'Bắt buộc' },
      { name: 'Object-Oriented Programming (OOP)', level: 'Bắt buộc' },
      { name: 'Data Structures & Algorithms', level: 'Bắt buộc' },
      { name: 'Design Patterns', level: 'Quan trọng' },
      { name: 'Git', level: 'Quan trọng' },
      { name: 'SQL', level: 'Quan trọng' },
    ],
  },
  {
    id: 'backend-python',
    name: 'Backend Python Developer',
    requiredSkills: [
      { name: 'Python', level: 'Bắt buộc' },
      { name: 'Django / FastAPI', level: 'Bắt buộc' },
      { name: 'PostgreSQL', level: 'Bắt buộc' },
      { name: 'Docker', level: 'Quan trọng' },
      { name: 'RESTful API', level: 'Bắt buộc' },
      { name: 'Git', level: 'Quan trọng' },
    ],
  },
  {
    id: 'ai-engineer',
    name: 'AI / Machine Learning Engineer',
    requiredSkills: [
      { name: 'Python', level: 'Bắt buộc' },
      { name: 'Machine Learning', level: 'Bắt buộc' },
      { name: 'PyTorch', level: 'Bắt buộc' },
      { name: 'Prompt Engineering', level: 'Quan trọng' },
      { name: 'Vector Databases', level: 'Quan trọng' },
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    name: 'Lập trình & Thuật toán',
    count: 10,
    skills: [
      'Java',
      'C++',
      'Python',
      'JavaScript / TypeScript',
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms',
      'Design Patterns',
      'Functional Programming',
      'Multithreading & Concurrency',
      'Git',
    ],
  },
  {
    id: 'backend-api',
    name: 'Backend & Kiến trúc hệ thống',
    count: 8,
    skills: [
      'RESTful API',
      'GraphQL',
      'WebSocket',
      'Authentication & Authorization',
      'Microservices',
      'Software Architecture',
      'Docker',
      'CI/CD',
    ],
  },
  {
    id: 'database',
    name: 'Cơ sở dữ liệu',
    count: 13,
    skills: [
      'MySQL',
      'PostgreSQL',
      'Microsoft SQL Server',
      'Oracle Database',
      'MongoDB',
      'Redis',
      'Elasticsearch',
      'Database Design',
      'Database Normalization',
      'Query Optimization',
      'Database Indexing',
      'Database Replication',
      'Database Backup & Recovery',
    ],
  },
  {
    id: 'ai-ml',
    name: 'AI và Machine Learning',
    count: 18,
    skills: [
      'Artificial Intelligence (AI)',
      'Machine Learning',
      'Deep Learning',
      'Natural Language Processing (NLP)',
      'Computer Vision',
      'Generative AI',
      'Large Language Models (LLM)',
      'AI Agent Development',
      'Prompt Engineering',
      'TensorFlow',
      'PyTorch',
      'Scikit-learn',
      'Feature Engineering',
      'Model Training & Evaluation',
      'Model Deployment',
      'Retrieval-Augmented Generation (RAG)',
      'Vector Databases',
      'Fine-tuning LLM',
    ],
  },
];

export const SAMPLE_STUDENTS = [
  {
    id: 'sv-01',
    name: 'Nguyễn Văn An',
    currentRole: 'Sinh viên CNTT / Thực tập',
    experience: 'Năm 4 (Chuẩn bị tốt nghiệp)',
    skills: ['Java', 'Python', 'Git', 'SQL', 'MySQL', 'Object-Oriented Programming (OOP)'],
  },
  {
    id: 'sv-02',
    name: 'Trần Minh Khôi',
    currentRole: 'Junior Backend Developer',
    experience: '1 – 2 năm kinh nghiệm',
    skills: ['Python', 'PostgreSQL', 'Docker', 'RESTful API', 'Git', 'Redis'],
  },
  {
    id: 'sv-03',
    name: 'Lê Thảo Vy',
    currentRole: 'Sinh viên Khoa học dữ liệu',
    experience: 'Năm 3 / Thực tập sinh AI',
    skills: ['Python', 'Machine Learning', 'Scikit-learn', 'Prompt Engineering', 'SQL'],
  },
];

export const SAMPLE_CVS = [
  {
    id: 'cv-it',
    title: 'Trần Văn An (IT)',
    tag: 'CNTT',
    subtitle: 'Sinh viên CNTT muốn lên Backend Python Developer',
    content: `HỌ VÀ TÊN: Trần Văn An\nMỤC TIÊU: Backend Python Developer tại Cần Thơ\nHỌC VẤN: Đại học Cần Thơ - Ngành Kỹ thuật Phần mềm (2022 - 2026)\nKỸ NĂNG HIỆN CÓ: Python cơ bản, HTML/CSS, SQL, Git, OOP.\nKINH NGHIỆM: Thực tập sinh 3 tháng tại Mekong Tech, tham gia xây dựng API quản lý sinh viên.`,
  },
  {
    id: 'cv-acc',
    title: 'Nguyễn Thị Thu Hà',
    tag: 'Kế toán',
    subtitle: 'Thực tập sinh Kế toán muốn lên Kế Toán Tổng Hợp',
    content: `HỌ VÀ TÊN: Nguyễn Thị Thu Hà\nMỤC TIÊU: Kế Toán Tổng Hợp\nHỌC VẤN: Cử nhân Kế toán - Đại học Cần Thơ\nKỸ NĂNG HIỆN CÓ: MISA, Excel nâng cao, Lập chứng từ, Hạch toán cơ bản.\nKINH NGHIỆM: Thực tập 4 tháng hỗ trợ kê khai thuế GTGT và đối chiếu công nợ.`,
  },
  {
    id: 'cv-log',
    title: 'Lê Hoàng Nam (Logistics)',
    tag: 'Logistics',
    subtitle: 'Thực tập kho vận muốn lên Chuyên Viên Xuất Nhập Khẩu',
    content: `HỌ VÀ TÊN: Lê Hoàng Nam\nMỤC TIÊU: Chuyên Viên Xuất Nhập Khẩu\nHỌC VẤN: Kinh doanh quốc tế - ĐH Tây Đô\nKỸ NĂNG HIỆN CÓ: Incoterms 2020, Tiếng Anh giao tiếp, Quản lý kho, Excel.\nKINH NGHIỆM: Thực tập điều phối đơn hàng xuất khẩu nông sản ĐBSCL.`,
  },
  {
    id: 'cv-ocr',
    title: 'Ảnh Chụp CV (Scan OCR)',
    tag: 'Ảnh Scan',
    subtitle: 'Kiểm tra khả năng đọc ảnh trực tiếp của Gemini Vision',
    content: `[MẪU DỮ LIỆU OCR TỪ ẢNH CHỤP CV]\nỨng viên: Phạm Quốc Bảo | Vị trí hiện tại: Junior Frontend\nKỹ năng bóc tách: ReactJS, TypeScript, Tailwind CSS, Figma, Git.\nMục tiêu đề xuất: Fullstack Developer.`,
  },
];

export const JOBS_LIST = [
  {
    id: 'job-1',
    category: 'IT & Công nghệ',
    title: 'Python Backend Developer',
    company: 'Mekong Tech',
    logoLetter: 'M',
    location: 'Cần Thơ',
    salary: '15–25 triệu',
    posted: 'Mới đăng',
    matchPercent: 0,
    matchedSkills: [],
    missingSkills: [
      {
        skill: 'Python',
        course: 'Khóa học chuyên sâu về Python',
        provider: 'Skill Lens Lab Academy',
      },
      {
        skill: 'Docker',
        course: 'Docker & Containerization Thực chiến cho Backend Developer',
        provider: 'FPT Software Academy',
      },
      {
        skill: 'Tiếng Anh',
        course: 'Khóa học chuyên sâu về Tiếng Anh',
        provider: 'Skill Lens Lab Academy',
      },
    ],
    description:
      'Phát triển và bảo trì các dịch vụ backend bằng Python, làm việc cùng nhóm frontend và DevOps để tối ưu hiệu năng hệ thống dữ liệu doanh nghiệp tại ĐBSCL.',
    requirements: ['Python', 'Docker', 'Tiếng Anh'],
    benefits: [
      'Mức lương cạnh tranh 15–25 triệu/tháng, thưởng hiệu suất theo quý.',
      'Môi trường công nghệ trẻ trung tại trung tâm TP. Cần Thơ.',
      'Hỗ trợ chi phí học chứng chỉ Cloud & AI.',
    ],
    aboutCompany: 'Thông tin do nhà tuyển dụng đăng.',
  },
  {
    id: 'job-2',
    category: 'IT & Công nghệ',
    title: 'AI & Data Engineer (Junior)',
    company: 'Delta AI Solutions',
    logoLetter: 'D',
    location: 'Cần Thơ',
    salary: '14–22 triệu',
    posted: '2 ngày trước',
    matchPercent: 33,
    matchedSkills: ['Python'],
    missingSkills: [
      {
        skill: 'LLM & RAG',
        course: 'Xây dựng ứng dụng AI Agent & RAG thực chiến',
        provider: 'Skill Lens Lab Academy',
      },
      {
        skill: 'PostgreSQL',
        course: 'Thiết kế & Tối ưu Cơ sở dữ liệu PostgreSQL',
        provider: 'VNU Data Lab',
      },
    ],
    description:
      'Xây dựng pipeline xử lý dữ liệu tuyển dụng, tích hợp mô hình ngôn ngữ lớn (LLM) để phân tích kỹ năng ứng viên.',
    requirements: ['Python', 'LLM & RAG', 'PostgreSQL'],
    benefits: [
      'Làm việc trực tiếp với đội ngũ kỹ sư AI.',
      'Chế độ bảo hiểm đầy đủ, phụ cấp ăn trưa và laptop làm việc.',
    ],
    aboutCompany: 'Doanh nghiệp công nghệ dữ liệu tại Cần Thơ.',
  },
  {
    id: 'job-3',
    category: 'Logistics & XNK',
    title: 'Chuyên Viên Vận Hành Logistics & Cảng',
    company: 'Mekong Logistics Hub',
    logoLetter: 'L',
    location: 'Cần Thơ / Hậu Giang',
    salary: '12–18 triệu',
    posted: 'Hôm nay',
    matchPercent: 50,
    matchedSkills: ['Quản lý kho'],
    missingSkills: [
      {
        skill: 'Incoterms 2020',
        course: 'Thủ tục Hải quan & Incoterms Thực chiến',
        provider: 'Viện Logistics Cần Thơ',
      },
      {
        skill: 'ERP Supply Chain',
        course: 'Ứng dụng SAP/ERP trong vận hành chuỗi cung ứng',
        provider: 'Skill Lens Lab Academy',
      },
    ],
    description:
      'Điều phối hoạt động xuất nhập khẩu hàng nông sản, quản lý luồng container và thủ tục hải quan tại cụm cảng ĐBSCL.',
    requirements: ['Incoterms 2020', 'ERP Supply Chain', 'Tiếng Anh thương mại'],
    benefits: [
      'Mức lương 12–18 triệu + thưởng theo khối lượng container.',
      'Xe đưa đón nhân sự từ trung tâm Cần Thơ.',
      'Cơ hội thăng tiến lên Trưởng bộ phận điều phối.',
    ],
    aboutCompany: 'Tập đoàn logistics cảng biển hàng đầu khu vực Tây Nam Bộ.',
  },
  {
    id: 'job-4',
    category: 'Du lịch & Khách sạn',
    title: 'Giám Sát Dịch Vụ Khách Hàng Resort',
    company: 'Can Tho Riverside Resort',
    logoLetter: 'R',
    location: 'Cần Thơ',
    salary: '11–16 triệu',
    posted: '1 ngày trước',
    matchPercent: 66,
    matchedSkills: ['Giao tiếp', 'Tiếng Anh'],
    missingSkills: [
      {
        skill: 'PMS Opera Hotel',
        course: 'Vận hành hệ thống quản lý khách sạn quốc tế Opera',
        provider: 'Saigontourist Hospitality Academy',
      },
    ],
    description:
      'Quản lý chất lượng dịch vụ đón tiếp khách quốc tế, điều phối đội ngũ lễ tân và bộ phận F&B tiêu chuẩn 4 sao.',
    requirements: ['Tiếng Anh giao tiếp tốt', 'Kỹ năng giải quyết khiếu nại', 'Phần mềm PMS'],
    benefits: [
      'Lương 11–16 triệu + Service charge hàng tháng.',
      'Bao ăn theo ca làm việc, hỗ trợ đồng phục cao cấp.',
    ],
    aboutCompany: 'Khu nghỉ dưỡng sinh thái cao cấp ven sông Hậu.',
  },
  {
    id: 'job-5',
    category: 'Kinh tế & Tài chính',
    title: 'Kế Toán Tổng Hợp & Phân Tích Chi Phí',
    company: 'Tây Đô Agri Group',
    logoLetter: 'T',
    location: 'Cần Thơ',
    salary: '13–20 triệu',
    posted: '3 ngày trước',
    matchPercent: 50,
    matchedSkills: ['Excel nâng cao'],
    missingSkills: [
      {
        skill: 'MISA SME / FAST',
        course: 'Hạch toán thuế & Kế toán doanh nghiệp chuyên sâu',
        provider: 'Hiệp hội Kế toán & Kiểm toán VN',
      },
      {
        skill: 'Financial Modeling',
        course: 'Phân tích tài chính & Lập kế hoạch dòng tiền với AI',
        provider: 'Skill Lens Lab Academy',
      },
    ],
    description:
      'Lập báo cáo tài chính định kỳ, theo dõi công nợ, phân tích biến động chi phí sản xuất chế biến nông nghiệp xuất khẩu.',
    requirements: ['MISA/FAST', 'Báo cáo thuế', 'Phân tích tài chính'],
    benefits: [
      'Thu nhập 13–20 triệu, lương tháng 13 + thưởng lễ tết.',
      'Được đào tạo chứng chỉ kế toán trưởng.',
    ],
    aboutCompany: 'Doanh nghiệp xuất khẩu nông sản tiêu chuẩn quốc tế.',
  },
  {
    id: 'job-6',
    category: 'IT & Công nghệ',
    title: 'Kỹ Sư IoT & Drone Công Nghệ Cao',
    company: 'AgriTech Delta',
    logoLetter: 'A',
    location: 'Cần Thơ & An Giang',
    salary: '14–22 triệu',
    posted: 'Mới đăng',
    matchPercent: 33,
    matchedSkills: ['Tin học văn phòng'],
    missingSkills: [
      {
        skill: 'Nông nghiệp chính xác (Precision Agri)',
        course: 'Ứng dụng Drone & Cảm biến IoT trong canh tác lúa',
        provider: 'Viện Lúa ĐBSCL',
      },
      {
        skill: 'GIS & Bản đồ số hóa',
        course: 'Khai thác ảnh vệ tinh viễn thám nông nghiệp',
        provider: 'Đại học Cần Thơ',
      },
    ],
    description:
      'Chuyển giao công nghệ bay phun thuốc bằng Drone, vận hành trạm quan trắc sâu bệnh và độ mặn thông minh phục vụ bà con ĐBSCL.',
    requirements: ['Vận hành Drone', 'Cảm biến IoT', 'Kỹ thuật cây trồng'],
    benefits: [
      'Lương 14–22 triệu + phụ cấp công tác thực địa.',
      'Trang bị máy tính và thiết bị công nghệ hiện đại.',
    ],
    aboutCompany: 'Tiên phong chuyển đổi số nông nghiệp xanh tại ĐBSCL.',
  },
];

export const EXPLORE_INDUSTRIES = [
  { id: 'it', label: 'IT & Công nghệ' },
  { id: 'tourism', label: 'Du lịch & Khách sạn' },
  { id: 'logistics', label: 'Logistics & XNK' },
  { id: 'finance', label: 'Kinh tế & Tài chính' },
];

export const EXPLORE_SKILL_TYPES = [
  { id: 'hard', label: 'Chuyên môn (HARD)' },
  { id: 'tool', label: 'Công cụ (TOOL)' },
  { id: 'knowledge', label: 'Kiến thức (KNOWLLEDGE)' },
  { id: 'cert', label: 'Chứng chỉ (CERTIFICATION)' },
];

export const EXPLORE_SAMPLE_SKILLS = [
  { name: 'Python & FastAPI', demand: 88, supply: 41, gap: 47 },
  { name: 'Docker & Kubernetes', demand: 79, supply: 32, gap: 47 },
  { name: 'SQL & PostgreSQL', demand: 84, supply: 52, gap: 32 },
  { name: 'React / TypeScript', demand: 76, supply: 49, gap: 27 },
  { name: 'AI / Prompt Engineering', demand: 74, supply: 29, gap: 45 },
];
