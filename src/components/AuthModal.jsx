/* Lucian UX/UI Prompt #403 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#403 */

import { useState } from 'react';
import { X } from 'lucide-react';
import EmailSignInForm from './EmailSignInForm';

export default function AuthModal({ isOpen, mode = 'signup', onClose, onSuccess }) {
  const [activeTab, setActiveTab] = useState(mode);

  if (!isOpen) return null;

  const handleSuccess = (msg) => {
    onSuccess?.(msg);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div
        className="relative w-full max-w-[420px] rounded-[30px] bg-white p-7 shadow-2xl shadow-[rgba(40,30,80,0.22)] border border-[rgba(22,21,27,0.08)] animate-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F3EF] text-[#57535F] hover:bg-[#EAE7E1] hover:text-[#16151B] transition"
          aria-label="Đóng cửa sổ"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Brand Dot */}
        <div className="mb-4 flex items-center gap-2">
          <span className="h-4 w-4 rounded-full bg-gradient-to-tr from-[#3D8BFF] to-[#7B61FF]" />
          <span className="text-sm font-extrabold tracking-tight text-[#16151B]">
            Skill Lens <span className="text-[#6A57F2]">Lab</span>
          </span>
        </div>

        {/* Mode Toggle Tabs: Đăng ký | Đăng nhập (bỏ Get started) */}
        <div className="mb-6 flex rounded-full bg-[#F5F3EF] p-1 border border-[rgba(22,21,27,0.06)]">
          <button
            type="button"
            onClick={() => setActiveTab('signup')}
            className={`flex-1 rounded-full py-2 text-xs font-bold transition ${
              activeTab === 'signup'
                ? 'bg-[#16151B] text-white shadow-sm'
                : 'text-[#57535F] hover:text-[#16151B]'
            }`}
          >
            Đăng ký
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('login')}
            className={`flex-1 rounded-full py-2 text-xs font-bold transition ${
              activeTab === 'login'
                ? 'bg-[#16151B] text-white shadow-sm'
                : 'text-[#57535F] hover:text-[#16151B]'
            }`}
          >
            Đăng nhập
          </button>
        </div>

        <h2 id="auth-modal-title" className="text-xl font-black tracking-tight text-[#16151B]">
          {activeTab === 'signup' ? 'Tạo tài khoản mới' : 'Chào mừng trở lại'}
        </h2>
        <p className="mt-1 mb-5 text-xs text-[#8E8A97]">
          {activeTab === 'signup'
            ? 'Khám phá khoảng cách kỹ năng và nhận lộ trình học AI cá nhân hóa.'
            : 'Đăng nhập để xem báo cáo phân tích và cơ hội việc làm.'}
        </p>

        {/* Email sign-in / sign-up form with Prompt #403 */}
        <EmailSignInForm
          key={activeTab}
          mode={activeTab}
          onSuccess={handleSuccess}
          onSwitchMode={setActiveTab}
        />
      </div>
    </div>
  );
}
