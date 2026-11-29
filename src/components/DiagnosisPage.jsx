import { useState } from 'react';
import {
  TARGET_ROLES,
  SKILL_CATEGORIES,
} from '../data/pagesData';
import CustomSelectListbox from './CustomSelectListbox';
import StatefulInput from './StatefulInput';
import TestimonialStack from './TestimonialStack';
import ColoredTagInput from './ColoredTagInput';
import LiquidGlassButton from './LiquidGlassButton';

const INDUSTRY_OPTIONS = [
  {
    id: 'cntt',
    label: 'Công nghệ thông tin',
    badge: 'IT',
    gradient: 'linear-gradient(140deg,#3D8BFF,#6A57F2)',
  },
  {
    id: 'logistics',
    label: 'Logistics & Xuất nhập khẩu',
    badge: 'LOG',
    gradient: 'linear-gradient(140deg,#FFA94D,#F783AC)',
  },
  {
    id: 'finance',
    label: 'Kế toán – Tài chính',
    badge: 'TC',
    gradient: 'linear-gradient(140deg,#8B6CFF,#FF7A93)',
  },
  {
    id: 'tourism',
    label: 'Du lịch & Khách sạn',
    badge: 'DL',
    gradient: 'linear-gradient(140deg,#22C3A6,#0EA5E9)',
  },
];

const EXPERIENCE_OPTIONS = [
  {
    id: 'Năm 4 (Chuẩn bị tốt nghiệp)',
    label: 'Năm 4 (Chuẩn bị tốt nghiệp)',
    sublabel: 'Sinh viên chuẩn bị tốt nghiệp / Fresher',
    badge: 'Y4',
  },
  {
    id: 'Năm 3 / Thực tập sinh',
    label: 'Năm 3 / Thực tập sinh',
    sublabel: 'Đang tìm kiếm cơ hội thực tập thực tế',
    badge: 'Y3',
  },
  {
    id: 'Mới tốt nghiệp (Fresher)',
    label: 'Mới tốt nghiệp (Fresher)',
    sublabel: 'Dưới 1 năm kinh nghiệm làm việc',
    badge: 'FR',
  },
  {
    id: '1 – 2 năm kinh nghiệm',
    label: '1 – 2 năm kinh nghiệm',
    sublabel: 'Junior Developer / Chuyên viên sơ cấp',
    badge: 'JR',
  },
  {
    id: 'Trên 2 năm kinh nghiệm',
    label: 'Trên 2 năm kinh nghiệm',
    sublabel: 'Middle / Senior Specialist',
    badge: 'SR',
  },
];

const ROLES_BY_INDUSTRY = {
  cntt: [
    { id: 'software-engineer', name: 'Software Engineer (Kỹ sư phần mềm)', badge: 'SE' },
    { id: 'backend-python', name: 'Backend Python Developer', badge: 'PY' },
    { id: 'ai-engineer', name: 'AI / Machine Learning Engineer', badge: 'AI' },
    { id: 'frontend-dev', name: 'Frontend React / Vue Developer', badge: 'FE' },
  ],
  logistics: [
    { id: 'import-export-specialist', name: 'Chuyên viên Xuất nhập khẩu', badge: 'XNK' },
    { id: 'logistics-coordinator', name: 'Điều phối vận tải & Logistics', badge: 'LOG' },
    { id: 'warehouse-lead', name: 'Giám sát kho bãi (Warehouse)', badge: 'KHO' },
    { id: 'customs-officer', name: 'Chuyên viên thủ tục Hải quan', badge: 'HQ' },
  ],
  finance: [
    { id: 'general-accountant', name: 'Kế toán tổng hợp', badge: 'KT' },
    { id: 'financial-analyst', name: 'Chuyên viên phân tích tài chính', badge: 'TC' },
    { id: 'tax-specialist', name: 'Chuyên viên tư vấn & Kê khai thuế', badge: 'THU' },
    { id: 'internal-auditor', name: 'Kiểm toán viên nội bộ', badge: 'KTN' },
  ],
  tourism: [
    { id: 'hotel-manager', name: 'Quản trị khách sạn & Resort', badge: 'KS' },
    { id: 'tour-operator', name: 'Điều hành tour du lịch & Lữ hành', badge: 'DL' },
    { id: 'event-specialist', name: 'Chuyên viên tổ chức sự kiện', badge: 'SK' },
    { id: 'fnb-supervisor', name: 'Giám sát ẩm thực & Nhà hàng (F&B)', badge: 'FB' },
  ],
};

const ALL_ROLES = [
  ...ROLES_BY_INDUSTRY.cntt,
  ...ROLES_BY_INDUSTRY.logistics,
  ...ROLES_BY_INDUSTRY.finance,
  ...ROLES_BY_INDUSTRY.tourism,
];

export default function DiagnosisPage({ onNotify, onOpenAuth }) {
  const [fullName, setFullName] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedRoleId, setSelectedRoleId] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [currentRole, setCurrentRole] = useState('');
  const [experience, setExperience] = useState('');

  const currentRoleList = selectedIndustry
    ? (ROLES_BY_INDUSTRY[selectedIndustry] || TARGET_ROLES)
    : ALL_ROLES;

  const targetRoleOptions = currentRoleList.map((r) => ({
    id: r.id,
    label: r.name,
    badge: r.badge || 'CV',
    gradient: 'linear-gradient(140deg,#6A57F2,#3D8BFF)',
  }));

  const handleIndustryChange = (indId) => {
    setSelectedIndustry(indId);
    // If current selected role doesn't belong to the newly selected industry, reset it
    const rolesForInd = ROLES_BY_INDUSTRY[indId] || [];
    if (!rolesForInd.some((r) => r.id === selectedRoleId)) {
      setSelectedRoleId('');
    }
  };

  const handleSelectStudentProfile = (student) => {
    if (!student) return;
    setFullName(student.name);
    setCurrentRole(student.currentRole);
    setExperience(student.experience);
    setSelectedIndustry(student.industry);
    setSelectedRoleId(student.targetRole);
    setSelectedSkills(student.skills);
    onNotify(`Đã nạp hồ sơ mẫu: ${student.name} (${student.skills.length} kỹ năng)`);
  };

  const handleDiagnose = () => {
    onNotify('Vui lòng đăng nhập tài khoản để thực hiện Chẩn đoán kỹ năng.');
    onOpenAuth?.('login');
  };

  return (
    <main className="mx-auto max-w-[960px] px-4 pb-24 pt-7 sm:px-6">
      <p className="mb-6 text-center text-xs font-semibold text-[#57535F] sm:text-[13px]">
        Chọn ngành, tick kỹ năng bạn có. Chẩn đoán lỗ hổng và kê đơn khóa học bù đắp ngay.
      </p>

      {/* Main White Card styled after Relay (Image 2) */}
      <section className="rounded-[30px] bg-white p-6 sm:p-9 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)]">
        {/* Card Header */}
        <div className="mb-6 text-center">
          <h1 className="text-xl font-black text-[#16151B] sm:text-2xl">
            Hồ Sơ Năng Lực &amp; <span className="text-[#6A57F2]">Mục Tiêu Nghề Nghiệp</span>
          </h1>
          <p className="mt-2 text-xs text-[#8E8A97]">
            Chọn ngành nghề, chức vụ hướng tới và đánh dấu các kỹ năng hiện có để hệ thống chẩn đoán khoảng cách kỹ năng (Skill Gap).
          </p>
        </div>

        {/* Name & Quick Sample Row with Testimonial Stack (Prompt #422) */}
        <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2 items-start">
          <div>
            <StatefulInput
              label="Họ và tên sinh viên / người lao động"
              value={fullName}
              onChange={setFullName}
              placeholder="Nhập tên của bạn..."
              errorText="Vui lòng nhập tên của bạn (tối thiểu 2 ký tự)"
            />
            {fullName && (
              <button
                type="button"
                onClick={() => {
                  setFullName('');
                  setCurrentRole('');
                  setExperience('');
                  setSelectedIndustry('');
                  setSelectedRoleId('');
                  setSelectedSkills([]);
                  onNotify('Đã xóa trắng form để nhập lại từ đầu');
                }}
                className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E8A97] hover:text-[#D93A55] transition-colors cursor-pointer"
              >
                <span>✕ Xóa trắng thông tin để nhập mới</span>
              </button>
            )}
          </div>

          <div>
            <label className="mb-2 block text-[15px] sm:text-[16px] font-bold text-[#16151B]">
              Chọn nhanh hồ sơ sinh viên mẫu (CSDL)
            </label>
            <TestimonialStack onSelectStudent={handleSelectStudentProfile} />
          </div>
        </div>

        {/* Step 1 & Step 2 Boxes with Custom Select Listbox */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Step 1 */}
          <div className={`rounded-[22px] border p-4.5 transition-all duration-300 ${
            selectedIndustry
              ? 'border-[#119C72]/35 bg-white/95 shadow-[0_4px_24px_-10px_rgba(17,156,114,0.15)]'
              : 'border-[rgba(22,21,27,0.08)] bg-[#F5F3EF]/70'
          }`}>
            <div className="mb-3.5 flex items-center justify-between">
              <span className="text-[15px] sm:text-[16px] font-bold text-[#16151B]">
                Bước 1 • Mục tiêu ngành nghề
              </span>
              <span className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                selectedIndustry ? 'bg-[#119C72]/12 text-[#119C72]' : 'bg-black/5 text-[#57535F]'
              }`}>
                {selectedIndustry ? '✓ Đã chọn' : 'Bắt buộc'}
              </span>
            </div>

            <CustomSelectListbox
              options={INDUSTRY_OPTIONS}
              value={selectedIndustry}
              onChange={handleIndustryChange}
              placeholder="-- Chọn ngành nghề mục tiêu --"
              ariaLabel="Mục tiêu ngành nghề"
            />
          </div>

          {/* Step 2 */}
          <div className={`rounded-[22px] border p-4.5 transition-all duration-300 ${
            selectedRoleId
              ? 'border-[#119C72]/35 bg-white/95 shadow-[0_4px_24px_-10px_rgba(17,156,114,0.15)]'
              : 'border-[rgba(22,21,27,0.08)] bg-[#F5F3EF]/70'
          }`}>
            <div className="mb-3.5 flex items-center justify-between">
              <span className="text-[15px] sm:text-[16px] font-bold text-[#16151B]">
                Bước 2 • Chức vụ mục tiêu đánh giá Gap
              </span>
              {selectedRoleId && (
                <span className="rounded-full bg-[#119C72]/12 px-3 py-1 text-[11px] font-bold text-[#119C72]">
                  ✓ Đã chọn
                </span>
              )}
            </div>

            <CustomSelectListbox
              options={targetRoleOptions}
              value={selectedRoleId}
              onChange={setSelectedRoleId}
              placeholder="-- Chọn chức vụ mục tiêu --"
              ariaLabel="Chức vụ mục tiêu"
            />
          </div>
        </div>

        {/* Skills Selection with Colored Tag Input (Prompt #029) */}
        <div className="mb-6">
          <ColoredTagInput
            tags={selectedSkills}
            onChange={setSelectedSkills}
            categories={SKILL_CATEGORIES}
            max={35}
            title="Đánh dấu kỹ năng bạn hiện có"
            placeholder="Nhập kỹ năng mới (ví dụ: Next.js, Docker, Java...) rồi bấm Enter"
            onClearAll={() => setSelectedSkills([])}
          />
        </div>

        {/* Current Role & Experience with Custom Select Listbox */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-[15px] sm:text-[16px] font-bold text-[#16151B]">
              Chức vụ lúc trước / hiện tại
            </label>
            <input
              type="text"
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value)}
              placeholder="VD: Sinh viên CNTT / Thực tập"
              className={`w-full h-[52px] rounded-[16px] px-4 text-[15px] font-semibold text-[#16151B] transition-all duration-300 outline-none ${
                currentRole.trim()
                  ? 'bg-white border-0 shadow-[inset_0_0_0_1.5px_#119C72,0_0_0_5px_rgba(17,156,114,0.14)]'
                  : 'bg-[#F5F3EF]/70 border border-[rgba(22,21,27,0.12)] focus:border-[#6A57F2] focus:bg-white focus:shadow-[0_0_0_4px_rgba(106,87,242,0.12)] placeholder:text-[#8E8A97]'
              }`}
            />
          </div>

          <div>
            <label className="mb-2 block text-[15px] sm:text-[16px] font-bold text-[#16151B]">
              Năm học / kinh nghiệm thực tế
            </label>
            <CustomSelectListbox
              options={EXPERIENCE_OPTIONS}
              value={experience}
              onChange={setExperience}
              placeholder="-- Chọn năm học / kinh nghiệm thực tế --"
              ariaLabel="Năm học / kinh nghiệm thực tế"
            />
          </div>
        </div>

        {/* Liquid Glass CTA Button (Prompt #001 / #211) */}
        <div className="my-2 flex justify-center">
          <LiquidGlassButton
            label="CHẨN ĐOÁN KỸ NĂNG NGAY"
            loadingLabel="Đang phân tích kỹ năng..."
            successLabel="Đã chẩn đoán xong"
            onClick={handleDiagnose}
          />
        </div>
      </section>
    </main>
  );
}
