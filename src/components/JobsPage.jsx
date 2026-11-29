import { useState, useTransition, useRef } from 'react';
import {
  MapPin,
  Clock,
  GraduationCap,
  Briefcase,
} from 'lucide-react';
import { JOBS_LIST } from '../data/pagesData';
import { PROVINCES } from '../data/dashboardData';
import SlidingPillTabs from './SlidingPillTabs';
import MagneticArrowButton from './MagneticArrowButton';
import SearchAutocomplete from './SearchAutocomplete';
import ProductDropdown from './ProductDropdown';
import CustomSelectListbox from './CustomSelectListbox';
import BookmarkRibbon from './BookmarkRibbon';

const INDUSTRY_OPTIONS = [
  {
    id: 'all',
    label: 'Tất cả ngành nghề',
    subtitle: 'Toàn bộ danh mục việc làm',
    colorClass: 'u413-c1',
  },
  {
    id: 'it',
    label: 'IT & Công nghệ',
    subtitle: 'Lập trình, AI, Hệ thống mạng',
    colorClass: 'u413-c2',
  },
  {
    id: 'logistics',
    label: 'Logistics & XNK',
    subtitle: 'Kho vận, Chuỗi cung ứng',
    colorClass: 'u413-c3',
  },
  {
    id: 'tourism',
    label: 'Du lịch & Khách sạn',
    subtitle: 'F&B, Điều hành tour, Lễ tân',
    colorClass: 'u413-c4',
  },
  {
    id: 'finance',
    label: 'Kinh tế & Tài chính',
    subtitle: 'Kế toán, Ngân hàng, Kiểm toán',
    colorClass: 'u413-c5',
  },
];

const JOB_LOCATION_OPTIONS = PROVINCES.map((p) => ({
  id: p.id,
  label: p.id === 'all' ? 'Toàn quốc' : p.label,
}));

const JOB_CATEGORIES = [
  'Tất cả',
  'IT & Công nghệ',
  'Du lịch & Khách sạn',
  'Logistics & XNK',
  'Kinh tế & Tài chính',
];

export default function JobsPage({ onNotify, onOpenAuth, isLoggedIn = false }) {
  const [keyword, setKeyword] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [activeCategoryPill, setActiveCategoryPill] = useState('Tất cả');
  const [selectedJobId, setSelectedJobId] = useState(JOBS_LIST[0].id);
  const [savedJobIds, setSavedJobIds] = useState([]);
  const [slideAnim, setSlideAnim] = useState({ isAnimating: false, direction: 0 });
  const [, startTransition] = useTransition();

  const handleToggleSave = (job, e) => {
    e?.stopPropagation?.();

    if (!isLoggedIn) {
      onNotify?.('Vui lòng đăng nhập tài khoản để lưu việc làm yêu thích.');
      onOpenAuth?.('login');
      return;
    }

    setSavedJobIds((prev) => {
      const isAlreadySaved = prev.includes(job.id);
      if (isAlreadySaved) {
        onNotify?.(`Đã bỏ lưu: ${job.title}`);
        return prev.filter((id) => id !== job.id);
      } else {
        onNotify?.(`Đã lưu việc làm: ${job.title}`);
        return [...prev, job.id];
      }
    });
  };

  const handleCategoryChange = (newCat, direction = 1) => {
    // Row by row slide animation setup
    setSlideAnim({ isAnimating: true, direction });
    startTransition(() => {
      setActiveCategoryPill(newCat);
    });

    const indMap = {
      'Tất cả': 'all',
      'IT & Công nghệ': 'it',
      'Du lịch & Khách sạn': 'tourism',
      'Logistics & XNK': 'logistics',
      'Kinh tế & Tài chính': 'finance',
    };
    if (indMap[newCat]) {
      setSelectedIndustry(indMap[newCat]);
    }

    setTimeout(() => {
      setSlideAnim({ isAnimating: false, direction });
    }, 40);
  };

  const handleIndustryChange = (newInd) => {
    setSelectedIndustry(newInd);
    const catMap = {
      all: 'Tất cả',
      it: 'IT & Công nghệ',
      tourism: 'Du lịch & Khách sạn',
      logistics: 'Logistics & XNK',
      finance: 'Kinh tế & Tài chính',
    };
    if (catMap[newInd]) {
      setActiveCategoryPill(catMap[newInd]);
    }
  };

  const filteredJobs = JOBS_LIST.filter((job) => {
    // Filter by category pill
    if (activeCategoryPill !== 'Tất cả' && job.category !== activeCategoryPill) {
      return false;
    }

    // Filter by location
    if (selectedLocation && selectedLocation !== 'all') {
      const locObj = PROVINCES.find((p) => p.id === selectedLocation);
      const locName = locObj ? locObj.label.toLowerCase() : '';
      if (locName) {
        const jobLoc = (job.location || '').toLowerCase();
        if (!jobLoc.includes(locName) && !locName.includes(jobLoc)) {
          return false;
        }
      }
    }

    // Filter by keyword
    if (keyword.trim()) {
      const q = keyword.toLowerCase();
      const matchText =
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.requirements.some((r) => r.toLowerCase().includes(q));
      if (!matchText) return false;
    }

    return true;
  });

  const activeJob =
    filteredJobs.find((j) => j.id === selectedJobId) ||
    filteredJobs[0] ||
    JOBS_LIST[0];

  const activeTotalReq =
    (activeJob?.matchedSkills?.length || 0) +
    (activeJob?.missingSkills?.length || 0);

  const descriptionRef = useRef(null);

  const handleScrollToDescription = () => {
    if (descriptionRef.current) {
      descriptionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
      descriptionRef.current.classList.add('ring-2', 'ring-[#6A57F2]/50', 'bg-white', 'p-4', 'rounded-2xl', 'shadow-md');
      setTimeout(() => {
        descriptionRef.current?.classList.remove('ring-2', 'ring-[#6A57F2]/50', 'shadow-md');
      }, 1600);
    }
  };

  return (
    <main className="mx-auto max-w-[1140px] px-4 pb-24 pt-8 sm:px-6">
      {/* Hero Header styled after Relay */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-black tracking-tight text-[#16151B] sm:text-4xl">
          Khám phá việc làm <span className="text-[#6A57F2]">Đa ngành &amp; Toàn quốc</span>
        </h1>
        <p className="mt-2 text-xs text-[#57535F] sm:text-sm max-w-xl mx-auto">
          Tìm kiếm việc làm và kết nối cơ hội nghề nghiệp thực tế được AI đối chiếu độ phù hợp kỹ năng trực tiếp với hồ sơ của bạn.
        </p>

        {/* Search Bar Card */}
        <div className="mx-auto mt-6 max-w-4xl rounded-[26px] bg-white p-3.5 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] sm:p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
            <div className="text-left sm:col-span-4">
              <label className="mb-1 block text-[10px] font-extrabold uppercase tracking-wider text-[#8E8A97]">
                TỪ KHOÁ
              </label>
              <SearchAutocomplete
                value={keyword}
                onChange={setKeyword}
                placeholder="Vị trí, kỹ năng, công ty..."
              />
            </div>

            <div className="text-left sm:col-span-3">
              <label className="mb-1 block text-[10px] font-extrabold uppercase tracking-wider text-[#8E8A97]">
                NGÀNH
              </label>
              <ProductDropdown
                value={selectedIndustry}
                onChange={handleIndustryChange}
                options={INDUSTRY_OPTIONS}
                placeholder="Chọn ngành nghề"
                ariaLabel="Chọn ngành nghề"
              />
            </div>

            <div className="text-left sm:col-span-2">
              <label className="mb-1 block text-[10px] font-extrabold uppercase tracking-wider text-[#8E8A97]">
                ĐỊA ĐIỂM
              </label>
              <CustomSelectListbox
                value={selectedLocation}
                onChange={setSelectedLocation}
                options={JOB_LOCATION_OPTIONS}
                placeholder="Chọn địa điểm"
                ariaLabel="Chọn địa điểm"
              />
            </div>

            {/* Magnetic Arrow Button (Prompt #002) */}
            <div className="sm:col-span-3">
              <MagneticArrowButton
                label="TÌM VIỆC NGAY"
                activeLabel="ĐANG TÌM KIẾM"
                onClick={() => onNotify(`Đang tìm kiếm ${filteredJobs.length} việc làm phù hợp...`)}
              />
            </div>
          </div>
        </div>

        {/* Sliding Pill Tabs (Prompt #039) for Categories */}
        <div className="mt-5 flex justify-center">
          <SlidingPillTabs
            tabs={JOB_CATEGORIES}
            activeTab={activeCategoryPill}
            onChange={handleCategoryChange}
            ariaLabel="Lĩnh vực việc làm"
          />
        </div>
      </div>

      {/* Main White Master-Detail Container */}
      <section className="rounded-[30px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] sm:p-8">
        {/* Top Meta Bar */}
        <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[rgba(22,21,27,0.08)] pb-4 sm:flex-row sm:items-center">
          <p className="text-xs text-[#57535F]">
            <strong className="text-[#16151B]">{filteredJobs.length} việc làm</strong> • {activeCategoryPill} • sắp xếp theo mức độ phù hợp với hồ sơ
          </p>
          <div className="flex items-center gap-2 text-xs text-[#8E8A97]">
            <span>Hồ sơ ứng viên:</span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF] px-3 py-1 text-[11px] font-bold text-[#16151B]">
              <GraduationCap className="h-3.5 w-3.5 text-[#6A57F2]" />
              Nguyễn Văn An (6 kỹ năng)
            </span>
          </div>
        </div>

        {/* 2 Columns: Job List + Job Detail */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Job Cards with row by row sliding animation */}
          <div className="space-y-3.5 lg:col-span-5">
            {filteredJobs.length === 0 ? (
              <div className="rounded-2xl bg-[#F5F3EF]/60 p-8 text-center text-xs text-[#8E8A97]">
                Chưa có việc làm nào phù hợp trong danh mục {activeCategoryPill}.
              </div>
            ) : (
              filteredJobs.map((job, idx) => {
                const isSelected = job.id === activeJob.id;
                const totalReq = job.matchedSkills.length + job.missingSkills.length;
                return (
                  <button
                    key={job.id}
                    type="button"
                    onClick={() => setSelectedJobId(job.id)}
                    className={`w-full rounded-[24px] border p-5 text-left transition u039-slide-row ${
                      isSelected
                        ? 'border-[#16151B] bg-white shadow-md ring-2 ring-black/5'
                        : 'border-[rgba(22,21,27,0.08)] bg-white hover:border-[#6A57F2]/50 hover:bg-[#F5F3EF]/30'
                    }`}
                    style={{
                      transform: slideAnim.isAnimating
                        ? `translateX(${slideAnim.direction * 45}%)`
                        : 'none',
                      opacity: slideAnim.isAnimating ? 0 : 1,
                      transitionDelay: `${idx * 45}ms`,
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#16151B] text-sm font-black text-white shadow-xs">
                          {job.logoLetter}
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-[#16151B]">
                            {job.title}
                          </h3>
                          <p className="text-xs font-semibold text-[#8E8A97]">
                            {job.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="rounded-full border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF] px-2.5 py-0.5 text-xs font-bold text-[#16151B]">
                          {job.matchPercent}%
                        </span>
                        <BookmarkRibbon
                          isSaved={savedJobIds.includes(job.id)}
                          saveCount={job.saves || 32}
                          onToggle={(saved, e) => handleToggleSave(job, e)}
                          size="sm"
                          ariaLabel={`Lưu công việc ${job.title}`}
                        />
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-3 text-[11px] text-[#57535F]">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-[#263A4D]" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        {job.salary}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Clock className="h-3.5 w-3.5 text-[#8E8A97]" />
                        {job.posted}
                      </span>
                    </div>

                    {/* Progress Box Styled after Image 2 */}
                    <div className="mt-3.5 rounded-2xl border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF]/50 p-3.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-black tracking-tight text-[#16151B]">
                          {job.matchedSkills.length}
                        </span>
                        <span className="text-lg font-black text-[#57535F]">
                          / {totalReq}
                        </span>
                        <span className="ml-1 text-xs font-semibold text-[#8E8A97]">
                          kỹ năng yêu cầu
                        </span>
                      </div>
                      <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EAE7E1]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#3B82F6]"
                          style={{ width: `${job.matchPercent}%` }}
                        />
                      </div>
                      <div className="mt-2 text-[13.5px] font-medium text-[#57535F]">
                        <span className="text-sm font-black text-[#16151B]">{job.matchPercent}%</span> mức độ đáp ứng
                      </div>
                    </div>

                    {/* Missing Skill Chips */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.missingSkills.map((ms) => (
                        <span
                          key={ms.skill}
                          className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-[10px] font-bold text-rose-600"
                        >
                          ! {ms.skill} - chưa có
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right: Job Detail Panel */}
          <div className="rounded-[28px] border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF]/30 p-6 lg:col-span-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#16151B] text-lg font-black text-white shadow-sm">
                  {activeJob.logoLetter}
                </div>
                <div>
                  <h2 className="text-lg font-black text-[#16151B]">
                    {activeJob.title}
                  </h2>
                  <p className="text-xs font-semibold text-[#8E8A97]">
                    {activeJob.company}
                  </p>
                </div>
              </div>

              {/* Bookmark Ribbon on Detail Panel */}
              <div className="shrink-0 self-end sm:self-auto">
                <BookmarkRibbon
                  isSaved={savedJobIds.includes(activeJob.id)}
                  saveCount={activeJob.saves || 48}
                  onToggle={(saved, e) => handleToggleSave(activeJob, e)}
                  size="md"
                  showMeta={true}
                  labelIdle="Lưu tin"
                  labelActive="Đã lưu"
                  ariaLabel={`Lưu công việc ${activeJob.title}`}
                />
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap gap-2 text-[11px]">
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[rgba(22,21,27,0.08)] px-3 py-1 font-semibold text-[#57535F]">
                Theo thông tin trong tin tuyển dụng
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[rgba(22,21,27,0.08)] px-3 py-1 font-semibold text-[#57535F]">
                <MapPin className="h-3.5 w-3.5 text-[#263A4D]" />
                {activeJob.location}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[rgba(22,21,27,0.08)] px-3 py-1 font-semibold text-[#57535F]">
                <Clock className="h-3.5 w-3.5 text-[#8E8A97]" />
                {activeJob.posted}
              </span>
              <button
                type="button"
                onClick={handleScrollToDescription}
                className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[rgba(22,21,27,0.12)] px-3.5 py-1 text-[11px] font-bold text-[#57535F] shadow-2xs transition hover:border-[#6A57F2] hover:bg-[#6A57F2]/10 hover:text-[#6A57F2] active:scale-95 cursor-pointer group"
                title="Bấm để cuộn xuống xem mô tả công việc chi tiết"
              >
                <Briefcase className="h-3.5 w-3.5 text-[#6A57F2] transition-transform group-hover:scale-110" />
                <span>Xem mô tả công việc</span>
                <span className="text-[10px] text-[#6A57F2] font-extrabold transition-transform group-hover:translate-y-0.5">↓</span>
              </button>
            </div>

            {/* Skill Gap Analysis Box */}
            <div className="mt-5 rounded-[24px] border border-[rgba(22,21,27,0.08)] bg-white p-5 shadow-2xs">
              <div className="mb-3 flex items-baseline justify-between">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-black tracking-tight text-[#16151B]">
                    {activeJob.matchedSkills.length}
                  </span>
                  <span className="text-lg font-black text-[#57535F]">
                    / {activeTotalReq}
                  </span>
                  <span className="ml-1 text-xs font-semibold text-[#8E8A97]">
                    kỹ năng yêu cầu
                  </span>
                </div>
                <span className="rounded-full border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF] px-2.5 py-0.5 text-xs font-bold text-[#16151B]">
                  {activeJob.matchPercent}%
                </span>
              </div>

              <div className="mb-4 h-2 w-full overflow-hidden rounded-full bg-[#EAE7E1]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#3B82F6]"
                  style={{ width: `${activeJob.matchPercent}%` }}
                />
              </div>

              <div className="mb-3 text-xs font-black text-[#119C72]">
                <span>KỸ NĂNG BẠN ĐÃ CÓ ({activeJob.matchedSkills.length}):</span>
              </div>
              {activeJob.matchedSkills.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {activeJob.matchedSkills.map((sk) => (
                    <span
                      key={sk}
                      className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold text-emerald-800"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              )}

              <div className="mb-3 text-xs font-black text-rose-600">
                <span>KỸ NĂNG CẦN BỔ SUNG ({activeJob.missingSkills.length}):</span>
              </div>

              <div className="space-y-2.5">
                {activeJob.missingSkills.map((ms) => (
                  <div
                    key={ms.skill}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF]/50 p-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="text-[11px] leading-relaxed text-[#57535F]">
                      <span className="mr-2 inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 font-bold text-rose-600">
                        {ms.skill}
                      </span>
                      <span className="text-[#8E8A97]">Khóa đề xuất: </span>
                      <strong className="text-[#16151B]">{ms.course}</strong>{' '}
                      <span className="text-[#8E8A97]">({ms.provider})</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onNotify(`Mở khóa học đề xuất: ${ms.course}`)}
                      className="shrink-0 rounded-full bg-[#16151B] px-4 py-1.5 text-[11px] font-bold text-white shadow-2xs hover:bg-black transition"
                    >
                      Xem khóa học →
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Job Description Sections */}
            <div
              ref={descriptionRef}
              className="mt-5 space-y-4 text-xs text-[#57535F] scroll-mt-28 transition-all duration-500 rounded-2xl"
            >
              <div>
                <h3 className="mb-1.5 text-xs font-black uppercase tracking-wide text-[#16151B]">
                  MÔ TẢ CÔNG VIỆC
                </h3>
                <p className="leading-relaxed text-[#57535F]">
                  {activeJob.description}
                </p>
              </div>

              <div>
                <h3 className="mb-1.5 text-xs font-black uppercase tracking-wide text-[#16151B]">
                  YÊU CẦU ỨNG VIÊN
                </h3>
                <ul className="list-inside list-disc space-y-1 text-[#57535F]">
                  {activeJob.requirements.map((req) => (
                    <li key={req}>{req}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="mb-1.5 text-xs font-black uppercase tracking-wide text-[#16151B]">
                  QUYỀN LỢI ĐƯỢC HƯỞNG
                </h3>
                <ul className="list-inside list-disc space-y-1 text-[#57535F]">
                  {activeJob.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[rgba(22,21,27,0.06)] bg-white p-4">
                <h4 className="text-xs font-black text-[#16151B]">
                  Về công ty {activeJob.company}
                </h4>
                <p className="mt-0.5 text-[11px] text-[#8E8A97]">
                  {activeJob.aboutCompany}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
