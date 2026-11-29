import { useState, useTransition } from 'react';
import {
  MapPin,
  Calendar,
  Inbox,
  BarChart3,
} from 'lucide-react';
import { PROVINCES, QUARTERS } from '../data/dashboardData';
import {
  EXPLORE_INDUSTRIES,
  EXPLORE_SKILL_TYPES,
  EXPLORE_SAMPLE_SKILLS,
} from '../data/pagesData';
import SlidingPillTabs from './SlidingPillTabs';
import CustomSelectListbox from './CustomSelectListbox';

export default function ExploreIndustriesPage() {
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [selectedQuarter, setSelectedQuarter] = useState('q1_2026');
  const [selectedIndustry, setSelectedIndustry] = useState('it');
  const [selectedSkillType, setSelectedSkillType] = useState('hard');
  const [slideAnim, setSlideAnim] = useState({ isAnimating: false, direction: 0 });
  const [, startTransition] = useTransition();

  const activeQuarter =
    QUARTERS.find((q) => q.id === selectedQuarter) || QUARTERS[0];
  const activeIndustryObj =
    EXPLORE_INDUSTRIES.find((i) => i.id === selectedIndustry) ||
    EXPLORE_INDUSTRIES[0];

  const industryLabels = EXPLORE_INDUSTRIES.map((i) => i.label);

  const handleIndustryChange = (label, direction = 1) => {
    const found = EXPLORE_INDUSTRIES.find((i) => i.label === label);
    if (found) {
      setSlideAnim({ isAnimating: true, direction });
      startTransition(() => {
        setSelectedIndustry(found.id);
      });
      setTimeout(() => {
        setSlideAnim({ isAnimating: false, direction });
      }, 40);
    }
  };

  return (
    <main className="mx-auto max-w-[1140px] px-4 pb-24 pt-8 sm:px-6">
      {/* Hero Title styled after Relay */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-black tracking-tight text-[#16151B] sm:text-4xl">
          Khám phá <span className="text-[#6A57F2]">ngành nghề</span>
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-xs text-[#57535F] sm:text-sm">
          Chọn ngành nghề để xem kỹ năng được tuyển dụng nhiều nhất và khoảng cách với nguồn cung lao động.
        </p>
      </div>

      {/* Filter Bar Card */}
      <section className="mb-6 rounded-[26px] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] sm:p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {/* 1. Địa điểm */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <label className="flex items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#57535F]">
              <MapPin className="h-4 w-4 text-[#263A4D]" />
              <span>Địa điểm:</span>
            </label>
            <div className="flex-1 min-w-0">
              <CustomSelectListbox
                options={PROVINCES.map((p) => ({
                  id: p.id,
                  label: p.label,
                }))}
                value={selectedProvince}
                onChange={setSelectedProvince}
                placeholder="Chọn địa điểm"
                ariaLabel="Chọn địa điểm"
              />
            </div>
          </div>

          {/* 2. Kỳ báo cáo */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <label className="flex items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#6A57F2]">
              <Calendar className="h-4 w-4 text-[#6A57F2]" />
              <span>Kỳ báo cáo:</span>
            </label>
            <div className="flex-1 min-w-0">
              <CustomSelectListbox
                options={QUARTERS.map((q) => ({
                  id: q.id,
                  label: q.label,
                  subtext: q.hasData ? 'Đã có dữ liệu' : undefined,
                }))}
                value={selectedQuarter}
                onChange={setSelectedQuarter}
                placeholder="Chọn kỳ báo cáo"
                ariaLabel="Chọn kỳ báo cáo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Industry & Skill Type Selector Card with Sliding Pill Tabs (Prompt #039) */}
      <section className="mb-6 rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)]">
        <div className="mb-5">
          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-wider text-[#8E8A97]">
            CHỌN NGÀNH NGHỀ (SLIDING PILL TABS)
          </p>
          <SlidingPillTabs
            tabs={industryLabels}
            activeTab={activeIndustryObj.label}
            onChange={handleIndustryChange}
            ariaLabel="Ngành nghề trọng điểm"
          />
        </div>

        <div className="border-t border-[rgba(22,21,27,0.08)] pt-4.5">
          <p className="mb-3 text-[10px] font-extrabold uppercase tracking-wider text-[#8E8A97]">
            LOẠI KỸ NĂNG CHUYÊN MÔN
          </p>
          <div className="flex flex-wrap gap-2">
            {EXPLORE_SKILL_TYPES.map((st) => {
              const active = selectedSkillType === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedSkillType(st.id)}
                  className={`rounded-full border px-4 py-1.5 text-[11px] font-bold transition ${
                    active
                      ? 'border-[#16151B] bg-[#16151B] text-white shadow-sm'
                      : 'border-[rgba(22,21,27,0.08)] bg-[#F5F3EF] text-[#57535F] hover:bg-[#EAE7E1] hover:text-[#16151B]'
                  }`}
                >
                  {st.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 KPI Summary Cards with row-by-row animation */}
      <section
        className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3 u039-slide-row"
        style={{
          transform: slideAnim.isAnimating
            ? `translateX(${slideAnim.direction * 35}%)`
            : 'none',
          opacity: slideAnim.isAnimating ? 0 : 1,
        }}
      >
        <div className="rounded-[24px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)]">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#8E8A97]">
            TIN TUYỂN DỤNG
          </p>
          <p className="mt-2 text-3xl font-black text-[#16151B]">
            {activeQuarter.hasData ? '385' : '0'}
          </p>
          <p className="mt-1.5 text-[11px] font-bold text-[#119C72]">
            + Từ TopCV
          </p>
        </div>

        <div className="rounded-[24px] border-t-4 border-amber-400 bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)]">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#8E8A97]">
            MỨC LƯƠNG TRUNG BÌNH
          </p>
          <p className="mt-2 text-2xl font-black text-[#16151B] sm:text-[26px]">
            {activeQuarter.hasData ? '16 – 24' : 'Chưa có dữ liệu'}
          </p>
          <p className="mt-1.5 text-[11px] font-medium text-[#8E8A97]">
            Triệu đồng / tháng
          </p>
        </div>

        <div className="rounded-[24px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)]">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#8E8A97]">
            KỸ NĂNG THIẾU NHẤT
          </p>
          <p className="mt-2 text-2xl font-black text-rose-600 sm:text-[26px]">
            {activeQuarter.hasData ? 'Docker & K8s' : 'Chưa đủ dữ liệu'}
          </p>
          <p className="mt-1.5 text-[11px] font-bold text-rose-600">
            Gap cao nhất ngành
          </p>
        </div>
      </section>

      {/* Top 10 Key Skills Card */}
      <section
        className="rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] sm:p-7 u039-slide-row"
        style={{
          transform: slideAnim.isAnimating
            ? `translateX(${slideAnim.direction * 35}%)`
            : 'none',
          opacity: slideAnim.isAnimating ? 0 : 1,
          transitionDelay: '80ms',
        }}
      >
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#6A57F2]" />
              <h2 className="text-sm font-black text-[#16151B]">
                Top 10 Kỹ Năng Trọng Điểm Theo Ngành
              </h2>
              <span className="rounded-full bg-[#16151B] px-3 py-0.5 text-[10px] font-bold text-white">
                {activeIndustryObj.label}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#8E8A97]">
              Đối sánh trực tiếp giữa Nhu cầu tuyển dụng thực tế, Nguồn cung lao động và Chênh lệch thiếu hụt (Gap)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 text-rose-600">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              Nhu cầu (Demand)
            </span>
            <span className="inline-flex items-center gap-1.5 text-teal-700">
              <span className="h-2.5 w-2.5 rounded-full bg-teal-500" />
              Nguồn cung (Supply)
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#6A57F2]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#6A57F2]" />
              Chênh lệch (Gap)
            </span>
          </div>
        </div>

        {activeQuarter.hasData ? (
          <div className="space-y-3 rounded-2xl bg-[#F5F3EF]/60 p-4">
            {EXPLORE_SAMPLE_SKILLS.map((sk) => (
              <div key={sk.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#16151B]">{sk.name}</span>
                  <span className="text-[11px] font-black text-[#6A57F2]">
                    Gap: {sk.gap}%
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-rose-500"
                      style={{ width: `${sk.demand}%` }}
                    />
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-teal-500"
                      style={{ width: `${sk.supply}%` }}
                    />
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-[#6A57F2]"
                      style={{ width: `${sk.gap}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl bg-[#F5F3EF]/60 px-6 py-12 text-center">
            <div className="mb-2.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm border border-[rgba(22,21,27,0.06)]">
              <Inbox className="h-6 w-6 text-[#6A57F2]" />
            </div>
            <p className="text-xs font-bold text-[#16151B]">
              Chưa có dữ liệu hiển thị
            </p>
            <p className="mt-1 max-w-xs text-[11px] text-[#8E8A97]">
              Chưa có dữ liệu kỹ năng ngành cho địa điểm và kỳ báo cáo được lựa chọn.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
