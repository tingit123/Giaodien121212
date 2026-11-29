import { useState, useRef, useEffect } from 'react';
import {
  BookOpen,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';
import { SAMPLE_CVS } from '../data/pagesData';
import LiquidGlassButton from './LiquidGlassButton';
import DragDropUpload from './DragDropUpload';
import CheckoutSteps from './CheckoutSteps';

const SAMPLE_META = {
  'cv-it': {
    initial: 'A',
    avatarBg: '#5B50EE',
    name: 'Trần Văn An',
    role: 'Sinh viên CNTT • Cần Thơ',
    leadText: 'Sinh viên CNTT muốn định hướng thăng tiến lên ',
    highlight: 'Backend Python Developer',
    tailText: ' tại Mekong Tech.',
  },
  'cv-acc': {
    initial: 'H',
    avatarBg: '#EC4899',
    name: 'Nguyễn Thị Thu Hà',
    role: 'Cử nhân Kế toán • ĐH Cần Thơ',
    leadText: 'Thực tập sinh Kế toán cần bổ sung chuyên môn lên ',
    highlight: 'Kế Toán Tổng Hợp',
    tailText: ' vững vàng.',
  },
  'cv-log': {
    initial: 'N',
    avatarBg: '#0284C7',
    name: 'Lê Hoàng Nam',
    role: 'Kinh doanh quốc tế • ĐH Tây Đô',
    leadText: 'Thực tập kho vận ĐBSCL muốn bứt phá lên ',
    highlight: 'Chuyên Viên Xuất Nhập Khẩu',
    tailText: '.',
  },
  'cv-ocr': {
    initial: 'B',
    avatarBg: '#10B981',
    name: 'Phạm Quốc Bảo',
    role: 'Junior Frontend • Ảnh Scan',
    leadText: 'Thử nghiệm khả năng đọc hiểu & bóc tách của ',
    highlight: 'Gemini AI Vision OCR',
    tailText: ' từ ảnh chụp CV.',
  },
};

export default function CvAnalysisPage({ onNotify, onOpenAuth }) {
  const [cvText, setCvText] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleLoadSample = (sample) => {
    setCvText(sample.content);
    setActiveStep((prev) => Math.max(prev, 1));
    onNotify(`Đã nạp mẫu CV: ${sample.title}`);
  };

  const handleFileSelect = (file) => {
    if (file) {
      setActiveStep((prev) => Math.max(prev, 1));
      onNotify(`Đã chọn tệp: ${file.name}`);
    }
  };

  const handleFileDelete = () => {
    setActiveStep(0);
    onNotify('Đã xóa tệp CV – Bước tiến trình đã tự động bỏ tick.');
  };

  const handleAnalyze = () => {
    if (!cvText.trim() && activeStep === 0) {
      onNotify('Vui lòng tải lên CV hoặc chọn hồ sơ mẫu trước khi phân tích.');
      return;
    }

    onNotify('Vui lòng đăng nhập tài khoản để sử dụng AI Phân Tích CV.');
    onOpenAuth?.('login');

    // Tiến trình hoàn tất theo từng bước thực tế
    setActiveStep(1);
    const t1 = setTimeout(() => {
      setActiveStep(2);
    }, 800);
    const t2 = setTimeout(() => {
      setActiveStep(3);
    }, 1600);
    const t3 = setTimeout(() => {
      setActiveStep(4);
    }, 2400);
    timersRef.current = [t1, t2, t3];
  };

  return (
    <main className="mx-auto max-w-[1140px] px-4 pb-24 pt-8 sm:px-6">
      {/* Page Header */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-black tracking-tight text-[#16151B] sm:text-3xl">
          Phân Tích CV &amp; <span className="text-[#6A57F2]">Kê Đơn Lộ Trình Học (Gemini AI)</span>
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-xs text-[#57535F] sm:text-sm">
          Tải lên file CV hoặc dán văn bản - Google Gemini AI phân tích kỹ năng thiếu hụt và thiết kế lộ trình học cá nhân hóa
        </p>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Upload / Input CV */}
        <section className="rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] lg:col-span-4">
          <h2 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#16151B]">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#F5F3EF] text-[#6A57F2]">
              <FileText className="h-3.5 w-3.5" />
            </span>
            GỬI HỒ SƠ / CV ỨNG VIÊN
          </h2>

          {/* Drag & Drop Upload with Lucian Prompt #032 */}
          <div className="mb-4">
            <DragDropUpload
              onFileSelect={handleFileSelect}
              onFileDelete={handleFileDelete}
              accept=".png,.jpg,.jpeg,.webp,.pdf,.docx,.txt"
            />
          </div>

          {/* Textarea */}
          <label className="mb-1.5 block text-[11px] font-bold text-[#57535F]">
            Hoặc Dán Nội Dung Văn Bản CV (Nếu Không Tải Ảnh)
          </label>
          <textarea
            rows={5}
            value={cvText}
            onChange={(e) => {
              const val = e.target.value;
              setCvText(val);
              if (val.trim().length > 10) {
                setActiveStep((prev) => Math.max(prev, 1));
              } else if (val.trim().length === 0) {
                setActiveStep(0);
              }
            }}
            placeholder="Dán toàn bộ văn bản CV, quá trình học tập, kinh nghiệm và kỹ năng vào đây nếu bạn không tải ảnh lên..."
            className="mb-3.5 w-full rounded-2xl border border-[rgba(22,21,27,0.12)] bg-[#F5F3EF]/60 p-3.5 text-xs font-medium text-[#16151B] placeholder:text-[#8E8A97] focus:border-[#6A57F2] focus:bg-white focus:outline-none transition"
          />

          {/* Quick Sample Pills */}
          <div className="mb-4">
            <span className="mr-2 text-[11px] font-bold text-[#57535F]">
              Mẫu CV nhanh:
            </span>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SAMPLE_CVS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleLoadSample(sample)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF] px-3 py-1 text-[11px] font-bold text-[#16151B] transition hover:bg-[#EAE7E1]"
                >
                  {sample.tag === 'Ảnh Scan' ? (
                    <ImageIcon className="h-3 w-3 text-[#119C72]" />
                  ) : (
                    <FileText className="h-3 w-3 text-[#6A57F2]" />
                  )}
                  <span>{sample.tag}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Liquid Glass Analyze Button (Prompt #211) */}
          <div className="my-1 flex justify-center">
            <LiquidGlassButton
              label="AI Phân Tích CV Ngay"
              loadingLabel="Đang phân tích CV..."
              successLabel="Đã phân tích xong"
              onClick={handleAnalyze}
            />
          </div>
        </section>

        {/* Right Column: Guide & Quick Try */}
        <section className="rounded-[28px] bg-white p-6 shadow-[0_20px_50px_-20px_rgba(40,30,80,0.08)] border border-[rgba(22,21,27,0.08)] sm:p-8 lg:col-span-8">
          {/* Header */}
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-2.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F5F3EF] text-[#6A57F2] shadow-sm">
              <BookOpen className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-black tracking-tight text-[#16151B] sm:text-xl">
              Hướng Dẫn Phân Tích CV &amp; Kê Đơn Lộ Trình Học Bằng Gemini AI
            </h2>
            <p className="mx-auto mt-1.5 max-w-2xl text-xs leading-relaxed text-[#8E8A97] sm:text-sm">
              Hệ thống tự động đọc hiểu hồ sơ, bóc tách kỹ năng và đối chiếu khoảng cách năng lực theo chuẩn thị trường lao động thực tế.
            </p>
          </div>

          {/* Checkout Steps with Integrated 4 Cards & Stems (Prompt #444) */}
          <div className="mb-8">
            <CheckoutSteps currentStep={activeStep} />
          </div>

          {/* Quick Experiment Box */}
          <div className="mb-6 rounded-[24px] border border-dashed border-[rgba(22,21,27,0.12)] bg-[#F5F3EF]/60 p-5">
            <div className="mb-4 text-center">
              <h3 className="text-base font-black tracking-tight text-[#16151B] sm:text-lg">
                Thử Nghiệm Nhanh – Nhấp Vào CV Mẫu Bên Dưới Để Trải Nghiệm Ngay
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {SAMPLE_CVS.map((sample) => {
                const meta = SAMPLE_META[sample.id] || {
                  initial: sample.title.charAt(0),
                  avatarBg: '#5B50EE',
                  name: sample.title,
                  role: sample.tag,
                  leadText: sample.subtitle,
                  highlight: '',
                  tailText: '',
                };

                return (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => handleLoadSample(sample)}
                    className="group relative flex flex-col justify-between rounded-[22px] border border-[rgba(22,21,27,0.08)] bg-white p-4.5 text-left shadow-[0_4px_14px_rgba(22,21,27,0.03)] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#6A57F2]/40 hover:shadow-[0_16px_36px_-12px_rgba(106,87,242,0.18)] active:scale-[0.98] active:translate-y-0 cursor-pointer select-none"
                  >
                    {/* Quote / Subtitle with Highlighter */}
                    <p className="text-xs font-medium leading-relaxed text-[#16151B]">
                      {meta.leadText}
                      {meta.highlight && (
                        <mark className="mx-0.5 inline rounded-sm bg-[#FFF080] px-1 py-0.5 font-black text-[#16151B]">
                          {meta.highlight}
                        </mark>
                      )}
                      {meta.tailText}
                    </p>

                    {/* Footer: Avatar + Name & Role */}
                    <div className="mt-4 flex items-center gap-3 border-t border-[rgba(22,21,27,0.06)] pt-3">
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-black text-white shadow-sm transition-transform duration-200 group-hover:scale-105"
                        style={{ backgroundColor: meta.avatarBg }}
                      >
                        {meta.initial}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-black text-[#16151B]">
                          {meta.name}
                        </div>
                        <div className="truncate text-[11px] font-medium text-[#8E8A97]">
                          {meta.role}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom 2 Info Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF]/40 p-5">
              <h3 className="mb-2.5 text-sm font-black text-[#16151B]">
                Cách đọc báo cáo phân tích
              </h3>
              <ul className="space-y-2 text-xs text-[#57535F] leading-relaxed">
                <li>
                  <strong className="text-[#16151B]">Đã có:</strong> Kỹ năng ứng viên đã sở hữu và đáp ứng chuẩn tuyển dụng.
                </li>
                <li>
                  <strong className="text-rose-600">Đang thiếu (Skill Gap):</strong> Kỹ năng còn khuyết cần đào tạo bổ sung.
                </li>
                <li>
                  <strong className="text-[#16151B]">Khóa học kê đơn:</strong> Các khóa học chính xác bù đắp trực tiếp từng kỹ năng thiếu.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF]/40 p-5">
              <h3 className="mb-2.5 text-sm font-black text-[#16151B]">
                Chuẩn tuyển dụng &amp; bảo mật
              </h3>
              <ul className="space-y-2 text-xs text-[#57535F] leading-relaxed">
                <li>
                  <strong className="text-[#16151B]">Chuẩn thị trường:</strong> Đối chiếu trực tiếp với dữ liệu yêu cầu thực tế từ hơn 1.000 doanh nghiệp uy tín.
                </li>
                <li>
                  <strong className="text-[#16151B]">Bảo mật 100%:</strong> Dữ liệu CV chỉ được xử lý để bóc tách năng lực, không lưu trữ thông tin nhạy cảm.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
