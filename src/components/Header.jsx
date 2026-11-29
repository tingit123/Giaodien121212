import SwipeLinkedUnderlineTabs from './SwipeLinkedUnderlineTabs';
import SearchableAssigneeSelect from './SearchableAssigneeSelect';

export default function Header({
  activeTab,
  onTabChange,
  selectedRole,
  onRoleChange,
  onOpenAuth,
  onActionClick,
  pagesRef,
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(22,21,27,0.08)] bg-white/85 backdrop-blur-md transition-colors">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Top Row: Brand + Action Buttons styled after Relay (Image 2) */}
        <div className="flex h-16 items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onTabChange('overview')}
            className="flex items-center gap-2.5 text-left focus:outline-none group"
          >
            {/* Relay style gradient circle icon */}
            <span className="flex h-4 w-4 rounded-full bg-gradient-to-tr from-[#3D8BFF] via-[#7B61FF] to-[#1FB89A] shadow-xs group-hover:scale-110 transition-transform" />
            <span className="text-[20px] font-black tracking-tight text-[#16151B]">
              Skill Lens <span className="text-[#6A57F2]">Lab</span>
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Searchable Assignee / Demo Role Dropdown (#430) */}
            <SearchableAssigneeSelect
              value={selectedRole}
              onChange={onRoleChange}
              placeholder="Tìm vai trò, nhân sự..."
              ariaLabel="Chọn vai trò demo"
            />

            <button
              type="button"
              onClick={() => onActionClick('Đăng tuyển & tìm hồ sơ')}
              className="hidden rounded-full border border-[rgba(22,21,27,0.08)] bg-[#F5F3EF] px-4 py-2 text-xs font-bold text-[#57535F] transition hover:bg-[#EAE7E1] hover:text-[#16151B] sm:inline-flex"
            >
              Đăng tuyển &amp; tìm hồ sơ
            </button>

            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="rounded-full border border-[rgba(22,21,27,0.09)] bg-[#F5F3EF] px-4 py-2 text-xs font-extrabold text-[#16151B] transition hover:bg-[#EAE7E1] active:scale-[0.98]"
            >
              Đăng nhập
            </button>

            {/* Nút Đăng ký (đã bỏ chữ Get started) */}
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="rounded-full bg-[#16151B] px-5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-black hover:scale-[1.02] active:scale-[0.98]"
            >
              Đăng ký
            </button>
          </div>
        </div>

        {/* Second Row: Swipe-Linked Underline Tabs (Prompt #048) */}
        <div className="pb-1 pt-1">
          <SwipeLinkedUnderlineTabs
            activeTab={activeTab}
            onTabChange={onTabChange}
            pagesRef={pagesRef}
          />
        </div>
      </div>
    </header>
  );
}
