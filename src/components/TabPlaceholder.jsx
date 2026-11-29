import { ArrowLeft } from 'lucide-react';

export default function TabPlaceholder({ tabLabel, onBack }) {
  return (
    <main className="mx-auto max-w-[1140px] px-4 py-16 sm:px-6">
      <div className="rounded-[32px] bg-white p-8 text-center shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] sm:p-14">
        <h2 className="text-2xl font-black text-[#16151B]">{tabLabel}</h2>
        <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#57535F] sm:text-sm">
          Phân hệ <span className="font-bold text-[#16151B]">{tabLabel}</span> đang sẵn sàng để tích hợp dữ liệu và tính năng chi tiết.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#16151B] px-6 py-2.5 text-xs font-black text-white shadow-sm transition hover:bg-black hover:scale-[1.02]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại Dashboard Tổng Quan</span>
        </button>
      </div>
    </main>
  );
}
