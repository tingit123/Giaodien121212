import { useState, useRef } from 'react';
import {
  MapPin,
  Calendar,
  Hourglass,
  CheckCircle2,
} from 'lucide-react';
import CustomSelectListbox from './CustomSelectListbox';
import ProgressDownloadButton from './ProgressDownloadButton';
import SkillGapBarChart from './SkillGapBarChart';
import DonutChartReSplit from './DonutChartReSplit';
import StructureMorphBarChart from './StructureMorphBarChart';
import RollingStatNumber from './RollingStatNumber';
import {
  PROVINCES,
  QUARTERS,
  TREND_CARDS,
  SHIFT_TABLE_DATA,
} from '../data/dashboardData';
import ScrubMultiLineChart from './ScrubMultiLineChart';

function TrendCard({ card }) {
  const statRef = useRef(null);
  return (
    <article
      className="flex flex-col justify-between rounded-[24px] border border-[rgba(22,21,27,0.08)] bg-white p-5.5 shadow-[0_10px_30px_-15px_rgba(40,30,80,0.06)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(40,30,80,0.12)] cursor-default"
      onMouseEnter={() => statRef.current?.roll()}
    >
      <div>
        <h3 className="text-[15px] font-extrabold text-[#16151B]">
          {card.title}
        </h3>
        <div className="mt-2.5 flex items-baseline gap-1.5">
          <RollingStatNumber
            ref={statRef}
            value={card.metric}
            className={card.metricColor}
          />
          <span className="text-[11px] font-medium text-[#8E8A97]">
            {card.metricLabel}
          </span>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-[#57535F]">
        {card.description}
      </p>
    </article>
  );
}

export default function OverviewDashboard({ onExport }) {
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [selectedQuarter, setSelectedQuarter] = useState('q3_2026');
  const [chartMode, setChartMode] = useState('col'); // 'col' | 'row'

  const activeQuarter =
    QUARTERS.find((q) => q.id === selectedQuarter) || QUARTERS[0];
  const activeProvince =
    PROVINCES.find((p) => p.id === selectedProvince) || PROVINCES[0];

  const locationCode = selectedProvince === 'all' ? 'Tất cả địa điểm' : activeProvince.label;

  return (
    <main className="mx-auto max-w-[1140px] px-4 pb-24 pt-8 sm:px-6">
      {/* Page Title & Export Button */}
      <div className="mb-8 flex flex-col items-center justify-center gap-4 text-center lg:relative">
        <div className="mx-auto text-center">
          <h1 className="text-3xl font-black tracking-tight text-[#16151B] sm:text-4xl lg:text-[42px]">
            Dashboard <span className="text-[#6A57F2]">Tổng Quan</span>
          </h1>
          <p className="mt-2 text-xs text-[#57535F] sm:text-sm">
            {locationCode} • {activeQuarter.label} — {activeQuarter.subtitle}
          </p>
        </div>

        <div className="lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 flex justify-end">
          <ProgressDownloadButton
            label="Xuất Báo Cáo"
            fileSize="2.4 MB"
            fileName={`Bao_cao_${activeQuarter.id}.pdf`}
            onDownload={() => onExport(activeQuarter.label, activeProvince.label)}
          />
        </div>
      </div>

      {/* Filter Bar Card */}
      <section className="mb-6 rounded-[26px] bg-white p-4 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] sm:p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {/* 1. Địa điểm */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#57535F]">
              <MapPin className="h-4 w-4 text-[#263A4D]" />
              <span>Địa điểm:</span>
            </span>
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
                showBadge={false}
                openOnHover={true}
              />
            </div>
          </div>

          {/* 2. Kỳ báo cáo */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex items-center gap-1.5 whitespace-nowrap text-xs font-bold text-[#6A57F2]">
              <Calendar className="h-4 w-4 text-[#6A57F2]" />
              <span>Kỳ báo cáo:</span>
            </span>
            <div className="flex-1 min-w-0">
              <CustomSelectListbox
                options={QUARTERS.map((q) => ({
                  id: q.id,
                  label: q.label,
                  subtext: q.hasData ? 'Đã có dữ liệu' : 'Chưa có dữ liệu',
                }))}
                value={selectedQuarter}
                onChange={setSelectedQuarter}
                placeholder="Chọn kỳ báo cáo"
                ariaLabel="Chọn kỳ báo cáo"
                showBadge={false}
                openOnHover={true}
              />
            </div>
          </div>
        </div>

        {/* Status Pill */}
        <div className="mt-3.5 flex items-center border-t border-[rgba(22,21,27,0.06)] pt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/50 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800">
            {activeQuarter.hasData ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Hourglass className="h-3.5 w-3.5 text-amber-600" />
            )}
            <span>{activeQuarter.statusText}</span>
          </span>
        </div>
      </section>

      {/* Top 2 Cards: Skill Gap & Industry Distribution */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Card: Top 5 Missing Skills */}
        <div className="flex flex-col rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] lg:col-span-7">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[13px] font-black uppercase tracking-wide text-[#16151B]">
                TOP 5 KỸ NĂNG THIẾU HỤT NHIỀU NHẤT
              </h2>
              <p className="mt-0.5 text-[11px] text-[#8E8A97]">
                Gap = Demand – Supply (dữ liệu {activeQuarter.id === 'q3_2026' ? 'Q3/2026' : activeQuarter.label})
              </p>
            </div>

            <div className="inline-flex rounded-full border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF] p-1 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setChartMode('col')}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition ${
                  chartMode === 'col'
                    ? 'bg-[#0D9488] text-white shadow-xs'
                    : 'text-[#57535F] hover:text-[#16151B]'
                }`}
              >
                Cột
              </button>
              <button
                type="button"
                onClick={() => setChartMode('row')}
                className={`rounded-full px-3.5 py-1 text-xs font-bold transition ${
                  chartMode === 'row'
                    ? 'bg-[#0D9488] text-white shadow-xs'
                    : 'text-[#57535F] hover:text-[#16151B]'
                }`}
              >
                Ngang
              </button>
            </div>
          </div>

          <SkillGapBarChart
            orientation={chartMode === 'col' ? 'vertical' : 'horizontal'}
          />

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-[#57535F]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
              Nhu cầu (Demand)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#14B8A6]" />
              Cung lao động (Supply)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]" />
              Thiếu hụt (Gap)
            </span>
          </div>
        </div>

        {/* Right Card: Industry Distribution (Prompt #097 Donut that re-splits) */}
        <div className="flex flex-col rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] lg:col-span-5">
          <div className="mb-2">
            <h2 className="text-[13px] font-black uppercase tracking-wide text-[#16151B]">
              PHÂN BỐ NGÀNH NGHỀ
            </h2>
            <p className="mt-0.5 text-[11px] text-[#8E8A97]">
              Tỷ lệ tin tuyển dụng theo ngành
            </p>
          </div>

          <DonutChartReSplit />
        </div>
      </section>

      {/* Insight Summary Banner */}
      <section className="mb-6 rounded-[24px] border border-[rgba(22,21,27,0.08)] bg-white/95 px-6 py-4.5 shadow-[0_10px_30px_-15px_rgba(40,30,80,0.06)]">
        <p className="text-xs leading-relaxed text-[#57535F] sm:text-[13px]">
          <span className="font-bold text-[#16151B]">Xu hướng dịch chuyển 2025 – 2026:</span>{' '}
          Nhóm ngành <span className="font-bold text-[#16151B]">IT &amp; Công nghệ (+35.1%)</span> và{' '}
          <span className="font-bold text-[#16151B]">Logistics &amp; XNK (+26.8%)</span> tiếp tục dẫn đầu tăng trưởng nhu cầu tuyển dụng, trong khi{' '}
          <span className="font-bold text-rose-600">Kế toán – Tài chính sụt giảm tỷ trọng (-42.2%)</span> do tác động của tự động hóa và AI.
        </p>
      </section>

      {/* 4 KPI Trend Cards with Odometer Rolling Digits (Prompt #426) */}
      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TREND_CARDS.map((card) => (
          <TrendCard key={card.id} card={card} />
        ))}
      </section>

      {/* 2 Analytical Charts Row */}
      <section className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)]">
          <div className="mb-3">
            <h2 className="text-[14px] font-black text-[#16151B]">
              Đường Đi Chuyển Dịch Nhu Cầu Việc Làm (2023 – 2027)
            </h2>
            <p className="mt-0.5 text-[11px] text-[#8E8A97]">
              Số lượng tin tuyển dụng theo từng ngành qua các mốc thời gian
            </p>
          </div>
          <ScrubMultiLineChart />
        </div>

        <div className="rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)]">
          <div className="mb-3">
            <h2 className="text-[14px] font-black text-[#16151B]">
              So Sánh Cơ Cấu Tỷ Trọng (2025 vs 2026)
            </h2>
            <p className="mt-0.5 text-[11px] text-[#8E8A97]">
              Dòng dịch chuyển thị phần giữa các ngành kinh tế trọng điểm
            </p>
          </div>
          <StructureMorphBarChart />
        </div>
      </section>

      {/* Bottom Detail Table */}
      <section className="rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)]">
        <div className="mb-4">
          <h2 className="text-[15px] font-black text-[#16151B]">
            Bảng Chi Tiết Mức Độ Dịch Chuyển &amp; Nguyên Nhân Tác Động
          </h2>
          <p className="mt-0.5 text-[11px] text-[#8E8A97]">
            Tổng hợp biến động cơ cấu nhu cầu nhân lực giữa năm 2025 và năm 2026
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[rgba(22,21,27,0.08)] bg-[#F5F3EF]/60 text-[11px] font-bold uppercase tracking-wider text-[#57535F]">
                <th className="rounded-tl-2xl px-4 py-3.5">Ngành nghề</th>
                <th className="px-4 py-3.5 text-right">Tỷ trọng 2025</th>
                <th className="px-4 py-3.5 text-right">Tỷ trọng 2026</th>
                <th className="px-4 py-3.5 text-right">Mức độ dịch chuyển</th>
                <th className="rounded-tr-2xl px-4 py-3.5">Nguyên nhân tác động chính</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(22,21,27,0.06)]">
              {SHIFT_TABLE_DATA.map((row) => (
                <tr key={row.sector} className="transition hover:bg-[#F5F3EF]/50">
                  <td className="px-4 py-4 font-bold text-[#16151B]">
                    {row.sector}
                  </td>
                  <td className="px-4 py-4 text-right font-medium text-[#57535F]">
                    {row.share2025}
                  </td>
                  <td className="px-4 py-4 text-right font-black text-[#16151B]">
                    {row.share2026}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        row.deltaType === 'positive'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : row.deltaType === 'warning'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : row.deltaType === 'teal'
                              ? 'bg-teal-50 text-teal-700 border border-teal-200'
                              : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      {row.delta}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-[#57535F] leading-relaxed">{row.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
